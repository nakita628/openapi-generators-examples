import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/verification/result',
    sValidator(
      'query',
      v.object({
        tran_id: v.string(),
        key: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        otp: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/verification/send',
    sValidator(
      'query',
      v.object({
        country_code: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
        tel: v.string(),
        key: v.string(),
        mesg: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
