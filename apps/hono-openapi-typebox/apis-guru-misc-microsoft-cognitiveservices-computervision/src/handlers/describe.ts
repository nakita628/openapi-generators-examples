import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComputerVisionErrorSchema, ImageDescriptionSchema, ImageUrlSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const describeHandler = new Hono().post(
  '/describe',
  describeRoute({
    description:
      'This operation generates a description of an image in human readable language with complete sentences. The description is based on a collection of content tags, which are also returned by the operation. More than one description can be generated for each image. Descriptions are ordered by their confidence score. Descriptions may include results from celebrity and landmark domain models, if applicable.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    operationId: 'DescribeImage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful DescribeImage request': {
                $ref: '#/components/examples/Successful_DescribeImage_request',
              },
            },
            schema: resolver(toStandardSchemaV1(ImageDescriptionSchema)),
          },
        },
        description: 'Image description object.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ComputerVisionErrorSchema)) },
        },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxCandidates: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        language: Type.Optional(
          Type.Union(
            [
              Type.Literal('en'),
              Type.Literal('es'),
              Type.Literal('ja'),
              Type.Literal('pt'),
              Type.Literal('zh'),
            ],
            { default: 'en' },
          ),
        ),
        descriptionExclude: Type.Optional(
          Type.Array(Type.Union([Type.Literal('Celebrities'), Type.Literal('Landmarks')])),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
