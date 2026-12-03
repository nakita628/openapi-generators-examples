import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateCheckoutSessionRequestSchema,
  CheckoutSessionPatchSessionRequestSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', CreateCheckoutSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    tbValidator('query', Type.Object({ sessionResult: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    tbValidator('json', CheckoutSessionPatchSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
