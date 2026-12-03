import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateCallRequestAnswerUrlSchema,
  CreateCallRequestNccoSchema,
  CreateCallResponseSchema,
  GetCallsResponseSchema,
  ConversationUuidSchema,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      description: 'Get details of your calls',
      operationId: 'getCalls',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetCallsResponseSchema) } },
          description: 'OK',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get details of your calls',
      tags: ['Calls'],
    }),
    validator(
      'query',
      v.object({
        status: v.optional(
          v.pipe(
            v.picklist([
              'started',
              'ringing',
              'answered',
              'machine',
              'completed',
              'busy',
              'cancelled',
              'failed',
              'rejected',
              'timeout',
              'unanswered',
            ]),
            v.metadata({ examples: ['started'] }),
          ),
        ),
        date_start: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2016-11-14T07:45:14Z'] }),
          ),
        ),
        date_end: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2016-11-14T07:45:14Z'] }),
          ),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        record_index: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        conversation_uuid: v.optional(ConversationUuidSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      description: 'Create an outbound Call',
      operationId: 'createCall',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CreateCallResponseSchema) } },
          description: 'Created',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create an outbound call',
      tags: ['Calls'],
    }),
    validator('json', v.union([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema])),
    (c) => { throw new Error('Not implemented') },
  )
