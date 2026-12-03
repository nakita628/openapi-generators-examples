import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CredentialsRequestSchema, PasswordChangeRequestSchema } from '../components'

export const authHandler = new Hono()
  .get(
    '/auth/grants',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/grants/:id', sValidator('param', z.object({ id: z.string().max(64) })), (c) => { throw new Error('Not implemented') })
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/login', sValidator('json', CredentialsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/setup', sValidator('json', CredentialsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/password', sValidator('json', PasswordChangeRequestSchema), (c) => { throw new Error('Not implemented') })
