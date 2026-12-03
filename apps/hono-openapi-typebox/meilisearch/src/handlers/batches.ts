import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AllBatchesSchema, BatchViewSchema, ResponseErrorSchema, StatusSchema } from '../components'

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

export const batchesHandler = new Hono()
  .get(
    '/batches',
    describeRoute({
      tags: ['Batches'],
      summary: 'Get batches',
      description:
        'List all batches, regardless of index. The batch objects are contained in the results array.\nBatches are always returned in descending order of uid. This means that by default, the most recently created batch objects appear first.\nBatch results are paginated and can be filtered with query parameters.',
      operationId: 'get_batches',
      responses: {
        '200': {
          description: 'Return the batches',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AllBatchesSchema)),
              example: {
                results: [
                  {
                    uid: 2,
                    details: { stopWords: ['of', 'the'] },
                    progress: null,
                    stats: {
                      totalNbTasks: 1,
                      status: { succeeded: 1 },
                      types: { settingsUpdate: 1 },
                      indexUids: { INDEX_NAME: 1 },
                    },
                    duration: 'PT0.110083S',
                    startedAt: '2024-12-10T15:49:04.995321Z',
                    finishedAt: '2024-12-10T15:49:05.105404Z',
                  },
                ],
                total: 3,
                limit: 1,
                from: 2,
                next: 1,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['tasks.get', 'tasks.*', '*'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          reverse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          batchUids: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          uids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          canceledBy: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          types: Type.Optional(Type.Array(Type.String())),
          statuses: Type.Optional(Type.Array(StatusSchema)),
          indexUids: Type.Optional(Type.Array(Type.String())),
          afterEnqueuedAt: Type.Optional(Type.String()),
          beforeEnqueuedAt: Type.Optional(Type.String()),
          afterStartedAt: Type.Optional(Type.String()),
          beforeStartedAt: Type.Optional(Type.String()),
          afterFinishedAt: Type.Optional(Type.String()),
          beforeFinishedAt: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batches/:batchUid',
    describeRoute({
      tags: ['Batches'],
      summary: 'Get one batch',
      description: 'Get a single batch.',
      operationId: 'get_batch',
      responses: {
        '200': {
          description: 'Return the batch',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchViewSchema)),
              example: {
                uid: 1,
                details: { receivedDocuments: 1, indexedDocuments: 1 },
                progress: null,
                stats: {
                  totalNbTasks: 1,
                  status: { succeeded: 1 },
                  types: { documentAdditionOrUpdate: 1 },
                  indexUids: { INDEX_NAME: 1 },
                },
                duration: 'PT0.364788S',
                startedAt: '2024-12-10T15:48:49.672141Z',
                finishedAt: '2024-12-10T15:48:50.036929Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['tasks.get', 'tasks.*', '*'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ batchUid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
