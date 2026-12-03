import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RegistrationRequestSchema } from '../components'

export const registerHandler = new Hono().post(
  '/register',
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
  sValidator('json', RegistrationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
