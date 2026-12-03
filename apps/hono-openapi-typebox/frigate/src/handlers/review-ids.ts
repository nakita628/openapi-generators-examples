import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema, ReviewSegmentResponseSchema } from '../components'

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

export const reviewIdsHandler = new Hono().get(
  '/review_ids',
  describeRoute({
    tags: ['Review'],
    summary: 'Review Ids',
    operationId: 'review_ids_review_ids_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(ReviewSegmentResponseSchema))),
          },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
      },
    },
    security: [{ frigateUserAuth: [] }],
    description: '**Access:** Authenticated user with access to the referenced camera.',
  }),
  validator('query', toStandardSchemaV1(Type.Object({ ids: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
