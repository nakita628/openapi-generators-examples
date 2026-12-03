import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountVerificationRoutesRequestSchema } from '../components'

export const accountVerificationHandler = new Hono()
  .get(
    '/accountVerification/reports/:code',
    sValidator('param', v.object({ code: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accountVerification/routes',
    sValidator('json', AccountVerificationRoutesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
