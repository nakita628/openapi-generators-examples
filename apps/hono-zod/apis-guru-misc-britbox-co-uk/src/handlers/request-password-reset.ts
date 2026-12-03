import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PasswordResetEmailRequestSchema } from '../components'

export const requestPasswordResetHandler = new Hono().post(
  '/request-password-reset',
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
  sValidator('json', PasswordResetEmailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
