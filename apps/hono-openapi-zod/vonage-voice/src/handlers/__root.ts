import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        status: z
          .enum([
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
          ])
          .meta({ examples: ['started'] })
          .exactOptional(),
        date_start: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2016-11-14T07:45:14Z'] })
          .exactOptional(),
        date_end: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2016-11-14T07:45:14Z'] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        record_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        conversation_uuid: ConversationUuidSchema.exactOptional(),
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
    validator('json', z.xor([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema])),
    (c) => { throw new Error('Not implemented') },
  )
