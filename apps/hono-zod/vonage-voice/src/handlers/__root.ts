import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateCallRequestAnswerUrlSchema,
  CreateCallRequestNccoSchema,
  ConversationUuidSchema,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    sValidator(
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
    sValidator('json', z.xor([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema])),
    (c) => { throw new Error('Not implemented') },
  )
