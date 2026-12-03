import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateCheckoutSessionRequestSchema,
  CheckoutSessionPatchSessionRequestSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', CreateCheckoutSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string' })),
    sValidator('query', type({ sessionResult: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string' })),
    sValidator('json', CheckoutSessionPatchSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
