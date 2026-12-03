import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attachmentsHandler = new Hono()
  .get('/attachments', (c) => { throw new Error('Not implemented') })
  .delete(
    '/attachments/:attachment_id',
    sValidator(
      'param',
      z.object({
        attachment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
