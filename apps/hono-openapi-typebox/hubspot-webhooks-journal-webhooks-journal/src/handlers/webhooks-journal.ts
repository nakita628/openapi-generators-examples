import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchInputStringSchema,
  BatchResponseJournalFetchResponseSchema,
  BatchResponseJournalFetchResponseWithErrorsSchema,
  CollectionResponseSubscriptionResponseNoPagingSchema,
  CrmObjectSnapshotBatchRequestSchema,
  CrmObjectSnapshotBatchResponseSchema,
  FilterCreateRequestSchema,
  FilterCreateResponseSchema,
  FilterResponseSchema,
  JournalFetchResponseSchema,
  SnapshotStatusResponseSchema,
  SubscriptionResponseSchema,
  SubscriptionUpsertRequestSchema,
  ErrorResponse,
} from '../components'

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

export const webhooksJournalHandler = new Hono()
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/earliest/:count',
    describeRoute({
      tags: ['Batch'],
      summary: 'Fetch earliest batch',
      description:
        "Retrieve the oldest entries still available in your app's journal, up to `count`.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/batch/earliest/{count}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseJournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          count: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/latest/:count',
    describeRoute({
      tags: ['Batch'],
      summary: 'Retrieve Latest Batch',
      description:
        "Retrieve the most recent entries in your app's journal, up to `count`. Entries are returned oldest first.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/batch/latest/{count}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseJournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          count: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
    '/webhooks-journal/journal-local/2026-09/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch read',
      description:
        "Fetch up to 100 journal entries by offset in a single request. Offsets that can't be fetched don't fail the request; they're listed in `errors` and counted in `numErrors`.",
      operationId: 'post-/webhooks-journal/journal-local/2026-09/batch/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseJournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BatchResponseJournalFetchResponseWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchInputStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/:offset/next/:count',
    describeRoute({
      tags: ['Batch'],
      summary: 'Fetch Batch',
      description:
        "Retrieve up to `count` entries that follow the given offset. Pass the last entry's `currentOffset` to fetch the next page.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/batch/{offset}/next/{count}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseJournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          count: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          offset: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal-local/2026-09/earliest',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve earliest',
      description:
        "Retrieve the oldest entry still available in your app's journal. Use `installPortalId` to limit it to one account.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/earliest',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        '204': { description: 'The journal has no entries', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal-local/2026-09/latest',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve latest',
      description:
        "Retrieve the most recent entry in your app's journal. Use `installPortalId` to limit it to one account.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/latest',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        '204': { description: 'The journal has no entries', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal-local/2026-09/offset/:offset/next',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve Next Batch',
      description:
        "Retrieve the entry that follows the given offset. Fails with a `404` if the offset has expired or doesn't exist.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/offset/{offset}/next',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        '204': { description: 'No journal entry exists after the given offset', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ offset: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal-local/2026-09/status/:statusId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of a snapshot request. Use the `snapshotStatusId` returned when the snapshot was requested.',
      operationId: 'get-/webhooks-journal/journal-local/2026-09/status/{statusId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SnapshotStatusResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ statusId: Type.String({ format: 'uuid', examples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/batch/earliest/:count',
    describeRoute({
      tags: ['Batch'],
      summary: 'Fetch Earliest Batch',
      description:
        "Retrieve the oldest entries still available in your app's journal, up to `count`.",
      operationId: 'get-/webhooks-journal/journal/2026-09/batch/earliest/{count}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseJournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          count: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal/2026-09/batch/latest/:count',
    describeRoute({
      tags: ['Batch'],
      summary: 'Retrieve latest batch',
      description:
        "Retrieve the most recent entries in your app's journal, up to `count`. Entries are returned oldest first.",
      operationId: 'get-/webhooks-journal/journal/2026-09/batch/latest/{count}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseJournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          count: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
    '/webhooks-journal/journal/2026-09/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch read',
      description:
        "Fetch up to 100 journal entries by offset in a single request. Offsets that can't be fetched don't fail the request; they're listed in `errors` and counted in `numErrors`.",
      operationId: 'post-/webhooks-journal/journal/2026-09/batch/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseJournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BatchResponseJournalFetchResponseWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchInputStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/batch/:offset/next/:count',
    describeRoute({
      tags: ['Batch'],
      summary: 'Fetch Batch',
      description:
        "Retrieve up to `count` entries that follow the given offset. Pass the last entry's `currentOffset` to fetch the next page.",
      operationId: 'get-/webhooks-journal/journal/2026-09/batch/{offset}/next/{count}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseJournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          count: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          offset: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal/2026-09/earliest',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve earliest entry',
      description:
        "Retrieve the oldest entry still available in your app's journal. Use `installPortalId` to limit it to one account.",
      operationId: 'get-/webhooks-journal/journal/2026-09/earliest',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        '204': { description: 'The journal has no entries', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal/2026-09/latest',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve latest journal',
      description:
        "Retrieve the most recent entry in your app's journal. Use `installPortalId` to limit it to one account.",
      operationId: 'get-/webhooks-journal/journal/2026-09/latest',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        '204': { description: 'The journal has no entries', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal/2026-09/offset/:offset/next',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve Next Entries',
      description:
        "Retrieve the entry that follows the given offset. Fails with a `404` if the offset has expired or doesn't exist.",
      operationId: 'get-/webhooks-journal/journal/2026-09/offset/{offset}/next',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JournalFetchResponseSchema)),
              example: null,
            },
          },
        },
        '204': { description: 'No journal entry exists after the given offset', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ offset: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          installPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
  .get(
    '/webhooks-journal/journal/2026-09/status/:statusId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of a snapshot request. Use the `snapshotStatusId` returned when the snapshot was requested.',
      operationId: 'get-/webhooks-journal/journal/2026-09/status/{statusId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SnapshotStatusResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ statusId: Type.String({ format: 'uuid', examples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks-journal/snapshots/2026-09/crm',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create Snapshot',
      description:
        "Capture the current state of up to 200 CRM objects. Each snapshot is written to your journal as a `SNAPSHOT` entry, and its progress can be checked with the status endpoint using the returned `snapshotStatusId`. This operation doesn't count toward the standard daily and ten-secondly rate limits, but is limited to 10 requests per second per app.",
      operationId: 'post-/webhooks-journal/snapshots/2026-09/crm',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CrmObjectSnapshotBatchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', toStandardSchemaV1(CrmObjectSnapshotBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List subscriptions',
      description: "Retrieve all of your app's subscriptions.",
      operationId: 'get-/webhooks-journal/subscriptions/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseSubscriptionResponseNoPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks-journal/subscriptions/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Upsert subscription',
      description:
        'Create a subscription, or update the existing one with the same subscription type, object type, and account. The request body sets which actions and objects are recorded in your journal.',
      operationId: 'post-/webhooks-journal/subscriptions/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', toStandardSchemaV1(SubscriptionUpsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks-journal/subscriptions/2026-09/filters',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create Filter',
      description:
        'Add a filter to a subscription. When a subscription has filters, only events that match at least one of them are recorded in your journal.',
      operationId: 'post-/webhooks-journal/subscriptions/2026-09/filters',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FilterCreateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', toStandardSchemaV1(FilterCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/filters/subscription/:subscriptionId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve filters',
      description: 'Retrieve all filters attached to a subscription.',
      operationId:
        'get-/webhooks-journal/subscriptions/2026-09/filters/subscription/{subscriptionId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(FilterResponseSchema, { examples: [null] })),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/filters/:filterId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve filter',
      description: 'Retrieve a filter by its ID.',
      operationId: 'get-/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FilterResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          filterId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/filters/:filterId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete filter',
      description: "Delete a filter from its subscription. This can't be undone.",
      operationId: 'delete-/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          filterId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/portals/:portalId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete Subscription',
      description:
        "Delete all of your app's subscriptions for an account, along with their filters. Changes in that account are no longer recorded in your journal.",
      operationId: 'delete-/webhooks-journal/subscriptions/2026-09/portals/{portalId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          portalId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/:subscriptionId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve subscription',
      description: 'Retrieve a subscription by its ID.',
      operationId: 'get-/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/:subscriptionId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete subscription',
      description: 'Delete a subscription by its ID.',
      operationId: 'delete-/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
