import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateCheckoutSessionRequestSchema,
  CheckoutSessionPatchSessionRequestSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', CreateCheckoutSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:sessionId',
    sValidator('param', v.object({ sessionId: v.string() })),
    sValidator('query', v.object({ sessionResult: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:sessionId',
    sValidator('param', v.object({ sessionId: v.string() })),
    sValidator('json', CheckoutSessionPatchSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
