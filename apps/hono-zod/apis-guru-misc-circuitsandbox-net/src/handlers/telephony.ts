import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const telephonyHandler = new Hono()
  .get('/telephony/deviceInfos', (c) => { throw new Error('Not implemented') })
  .get('/telephony/telephonyConversationId', (c) => { throw new Error('Not implemented') })
  .get(
    '/telephony/:telephonyConversationId/journal',
    sValidator('param', z.object({ telephonyConversationId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(9223372036854776000),
          )
          .default(0)
          .exactOptional(),
        numberOfEntries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        direction: z.enum(['AFTER', 'BEFORE', 'BOTH']).default('AFTER').exactOptional(),
        journalFilter: z
          .enum([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ])
          .default('ALL')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
