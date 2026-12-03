import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountVerificationRoutesRequestSchema } from '../components'

export const accountVerificationHandler = new Hono()
  .get(
    '/accountVerification/reports/:code',
    sValidator('param', z.object({ code: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accountVerification/routes',
    sValidator('json', AccountVerificationRoutesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
