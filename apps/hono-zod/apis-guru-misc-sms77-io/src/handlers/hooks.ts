import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hooksHandler = new Hono()
  .get('/hooks', sValidator('query', z.object({ action: z.literal('read') })), (c) => { throw new Error('Not implemented') })
  .post(
    '/hooks',
    sValidator(
      'query',
      z.object({
        action: z.enum(['subscribe', 'unsubscribe']),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        target_url: z.string().exactOptional(),
        event_type: z.enum(['all', 'sms_mo', 'dlr', 'voice_status']).exactOptional(),
        request_method: z.enum(['POST', 'JSON', 'GET']).default('POST').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
