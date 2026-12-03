import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/verification/result',
    sValidator(
      'query',
      z.object({
        tran_id: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        otp: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/verification/send',
    sValidator(
      'query',
      z.object({
        country_code: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        tel: z.string(),
        key: z.string(),
        mesg: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
