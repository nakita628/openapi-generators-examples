import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, DocGenJobsSchema } from '../components'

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

export const docgenBatchJobsHandler = new Hono().get(
  '/docgen_batch_jobs/:batch_id',
  describeRoute({
    operationId: 'get_docgen_batch_jobs_id_v2025.0',
    summary: 'Get Box Doc Gen jobs by batch ID',
    description: 'Lists Box Doc Gen jobs in a batch.',
    responses: {
      '200': {
        description: 'Returns a list of Box Doc Gen jobs in a Box Doc Gen batch.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocGenJobsSchema)) } },
      },
      '400': {
        description: 'Returned if the user has passed in a malformed marker or limit value.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '403': {
        description: 'The client does not have access rights to the content or resource requested.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returned if the batch is not found or the user does not\nhave access to the associated batch.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '429': {
        description: 'The user has sent too many requests in a given amount of time.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected condition was encountered on the server.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Box Doc Gen'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ batch_id: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
  (c) => { throw new Error('Not implemented') },
)
