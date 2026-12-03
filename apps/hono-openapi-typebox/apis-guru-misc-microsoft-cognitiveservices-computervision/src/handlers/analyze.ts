import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComputerVisionErrorSchema, ImageAnalysisSchema, ImageUrlSchema } from '../components'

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

export const analyzeHandler = new Hono().post(
  '/analyze',
  describeRoute({
    description:
      'This operation extracts a rich set of visual features based on the image content.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL. Within your request, there is an optional parameter to allow you to choose which features to return. By default, image categories are returned in the response.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    operationId: 'AnalyzeImage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful AnalyzeImage request': {
                $ref: '#/components/examples/Successful_AnalyzeImage_request',
              },
            },
            schema: resolver(toStandardSchemaV1(ImageAnalysisSchema)),
          },
        },
        description:
          'The response include the extracted features in JSON format. Here is the definitions for enumeration types:\r\n ClipartType\r\n Non - clipart = 0, ambiguous = 1, normal - clipart = 2, good - clipart = 3. LineDrawingTypeNon - LineDrawing = 0, LineDrawing = 1.',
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
        visualFeatures: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ImageType'),
              Type.Literal('Faces'),
              Type.Literal('Adult'),
              Type.Literal('Categories'),
              Type.Literal('Color'),
              Type.Literal('Tags'),
              Type.Literal('Description'),
              Type.Literal('Objects'),
              Type.Literal('Brands'),
            ]),
          ),
        ),
        details: Type.Optional(
          Type.Array(Type.Union([Type.Literal('Celebrities'), Type.Literal('Landmarks')])),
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
