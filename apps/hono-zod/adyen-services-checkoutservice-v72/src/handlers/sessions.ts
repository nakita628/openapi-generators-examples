import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateCheckoutSessionRequestSchema,
  CheckoutSessionPatchSessionRequestSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', CreateCheckoutSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:sessionId',
    sValidator('param', z.object({ sessionId: z.string() })),
    sValidator('query', z.object({ sessionResult: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:sessionId',
    sValidator('param', z.object({ sessionId: z.string() })),
    sValidator('json', CheckoutSessionPatchSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
