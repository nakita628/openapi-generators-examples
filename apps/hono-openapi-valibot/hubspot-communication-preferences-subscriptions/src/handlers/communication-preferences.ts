import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActionResponseWithResultsPublicStatusSchema,
  ActionResponseWithResultsPublicWideStatusSchema,
  ActionResponseWithResultsSubscriptionDefinitionSchema,
  BatchInputPublicStatusRequestSchema,
  BatchInputStringSchema,
  BatchResponsePublicBulkOptOutFromAllResponseSchema,
  BatchResponsePublicStatusSchema,
  BatchResponsePublicStatusBulkResponseSchema,
  BatchResponsePublicStatusBulkResponseWithErrorsSchema,
  BatchResponsePublicWideStatusBulkResponseSchema,
  BatchResponsePublicWideStatusBulkResponseWithErrorsSchema,
  PartialPublicStatusRequestSchema,
  ErrorResponse,
} from '../components'

export const communicationPreferencesHandler = new Hono()
  .get(
    '/communication-preferences/2026-09/definitions',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Retrieve all subscription status definitions',
      description: 'Get a list of subscription status definitions from the account.',
      operationId: 'get-/communication-preferences/2026-09/definitions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ActionResponseWithResultsSubscriptionDefinitionSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.read'] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          businessUnitId: v.pipe(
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
          includeTranslations: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch retrieve subscription statuses',
      description: 'Batch retrieve subscription statuses for a set of contacts.',
      operationId: 'post-/communication-preferences/2026-09/statuses/batch/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(BatchResponsePublicStatusBulkResponseSchema),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponsePublicStatusBulkResponseWithErrorsSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.statuses.batch.read'] }],
    }),
    validator(
      'query',
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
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
        ),
      }),
    ),
    validator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch unsubscribe contacts from all subscriptions',
      description: 'Unsubscribe a set of contacts from all email subscriptions.',
      operationId: 'post-/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(BatchResponsePublicBulkOptOutFromAllResponseSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.statuses.batch.write'] }],
    }),
    validator(
      'query',
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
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
        ),
        verbose: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ examples: [null], default: false }),
        ),
      }),
    ),
    validator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch retrieve contacts who have opted out of all communications',
      description: 'Checks whether a set of contacts have opted out of all communications.',
      operationId: 'post-/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(BatchResponsePublicWideStatusBulkResponseSchema),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponsePublicWideStatusBulkResponseWithErrorsSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.statuses.batch.read'] }],
    }),
    validator(
      'query',
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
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
        ),
      }),
    ),
    validator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/write',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch update subscription status',
      description: 'Update the subscription status for a set of contacts.',
      operationId: 'post-/communication-preferences/2026-09/statuses/batch/write',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(BatchResponsePublicStatusSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.statuses.batch.write'] }],
    }),
    validator('json', BatchInputPublicStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    describeRoute({
      tags: ['Status'],
      summary: 'Get subscription preferences for a specific contact',
      description: "Retrieve a contact's current email subscription preferences.",
      operationId: 'get-/communication-preferences/2026-09/statuses/{subscriberIdString}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ActionResponseWithResultsPublicStatusSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.read'] }],
    }),
    validator(
      'param',
      v.object({ subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    describeRoute({
      tags: ['Status'],
      summary: "Update a contact's subscription status",
      description: 'Set the subscription status of a specific contact.',
      operationId: 'post-/communication-preferences/2026-09/statuses/{subscriberIdString}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ActionResponseWithResultsPublicStatusSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.write'] }],
    }),
    validator(
      'param',
      v.object({ subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator('json', PartialPublicStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    describeRoute({
      tags: ['Status'],
      summary: "Retrieve a contact's unsubscribed status",
      description:
        'Check whether a contact has unsubscribed from all email subscriptions. If a contact has not opted out of all communications, the response `results` array will be empty.',
      operationId:
        'get-/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ActionResponseWithResultsPublicWideStatusSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.read'] }],
    }),
    validator(
      'param',
      v.object({ subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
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
        ),
        verbose: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ examples: [null], default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Unsubscribe a contact from all subscriptions',
      description: 'Unsubscribe a contact from all email subscriptions.',
      operationId:
        'post-/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ActionResponseWithResultsPublicStatusSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['communication_preferences.write'] }],
    }),
    validator(
      'param',
      v.object({ subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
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
        ),
        verbose: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ examples: [null], default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
