import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hooksHandler = new Hono()
  .get('/hooks', sValidator('query', v.object({ action: v.literal('read') })), (c) => { throw new Error('Not implemented') })
  .post(
    '/hooks',
    sValidator(
      'query',
      v.object({
        action: v.picklist(['subscribe', 'unsubscribe']),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        target_url: v.optional(v.string()),
        event_type: v.optional(v.picklist(['all', 'sms_mo', 'dlr', 'voice_status'])),
        request_method: v.optional(v.picklist(['POST', 'JSON', 'GET']), 'POST'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
