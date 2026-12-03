import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PasswordResetRequestSchema } from '../components'

export const resetPasswordHandler = new Hono().post(
  '/reset-password',
  sValidator(
    'query',
    z.object({
      ff: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  ),
  sValidator('json', PasswordResetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
