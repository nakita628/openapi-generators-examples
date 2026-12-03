import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AsyncOperationStatusSchema, SearchEverywhereResultSchema } from '../components'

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

export const searchHandler = new Hono()
  .get(
    '/search',
    describeRoute({
      description:
        'Search through everything in your account, from projects to documents, from source strings to translations...',
      operationId: 'searchEverywhere',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchEverywhereResultSchema)),
            },
          },
          description: 'Search result for multiple entities and paging',
        },
      },
      summary: 'Search everything in your account',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          'include[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('projects'),
                Type.Literal('documents'),
                Type.Literal('strings'),
              ]),
            ),
          ),
          page: Type.Optional(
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
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/documents/reindex',
    describeRoute({
      operationId: 'reindexDocuments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AsyncOperationStatusSchema)),
            },
          },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Reindex for search all of the client source and translation documents.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/documents/reindex/status',
    describeRoute({
      operationId: 'checkDocumentsReindex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AsyncOperationStatusSchema)),
            },
          },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Check reindex status of the client source and translation documents.',
      tags: ['Search'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ async_request_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
