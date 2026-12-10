import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(BatchResponseJournalFetchResponseSchema),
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
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
              schema: resolver(BatchResponseJournalFetchResponseSchema),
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
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
              schema: resolver(BatchResponseJournalFetchResponseSchema),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseJournalFetchResponseWithErrorsSchema),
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
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    validator('json', BatchInputStringSchema),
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
              schema: resolver(BatchResponseJournalFetchResponseSchema),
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
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(JournalFetchResponseSchema), example: null },
          },
        },
        '204': { description: 'The journal has no entries', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(JournalFetchResponseSchema), example: null },
          },
        },
        '204': { description: 'The journal has no entries', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(JournalFetchResponseSchema), example: null },
          },
        },
        '204': { description: 'No journal entry exists after the given offset', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('param', v.object({ offset: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(SnapshotStatusResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({
        statusId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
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
              schema: resolver(BatchResponseJournalFetchResponseSchema),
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
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
              schema: resolver(BatchResponseJournalFetchResponseSchema),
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
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
              schema: resolver(BatchResponseJournalFetchResponseSchema),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseJournalFetchResponseWithErrorsSchema),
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
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    validator('json', BatchInputStringSchema),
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
              schema: resolver(BatchResponseJournalFetchResponseSchema),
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
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(JournalFetchResponseSchema), example: null },
          },
        },
        '204': { description: 'The journal has no entries', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(JournalFetchResponseSchema), example: null },
          },
        },
        '204': { description: 'The journal has no entries', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(JournalFetchResponseSchema), example: null },
          },
        },
        '204': { description: 'No journal entry exists after the given offset', content: {} },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('param', v.object({ offset: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    validator(
      'query',
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(SnapshotStatusResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({
        statusId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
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
              schema: resolver(CrmObjectSnapshotBatchResponseSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', CrmObjectSnapshotBatchRequestSchema),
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
              schema: resolver(CollectionResponseSubscriptionResponseNoPagingSchema),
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
            'application/json': { schema: resolver(SubscriptionResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', SubscriptionUpsertRequestSchema),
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
            'application/json': { schema: resolver(FilterCreateResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', FilterCreateRequestSchema),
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
                v.pipe(v.array(FilterResponseSchema), v.metadata({ examples: [null] })),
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
      v.object({
        subscriptionId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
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
            'application/json': { schema: resolver(FilterResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({
        filterId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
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
      v.object({
        filterId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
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
      v.object({
        portalId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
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
            'application/json': { schema: resolver(SubscriptionResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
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
      v.object({
        subscriptionId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
