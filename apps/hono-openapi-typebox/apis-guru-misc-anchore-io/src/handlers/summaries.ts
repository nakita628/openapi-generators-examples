import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AnchoreImageTagSummaryListSchema, ApiErrorResponseSchema } from '../components'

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

export const summariesHandler = new Hono().get(
  '/summaries/imagetags',
  describeRoute({
    description: 'List all image tags visible to the user',
    operationId: 'list_imagetags',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AnchoreImageTagSummaryListSchema)),
          },
        },
        description: 'successful operation',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
        },
        description: 'Internal Error',
      },
    },
    summary: 'List all visible image digests and tags',
    tags: ['Summaries'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        image_status: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('all'), Type.Literal('active'), Type.Literal('deleting')]),
            { default: ['active'] },
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
