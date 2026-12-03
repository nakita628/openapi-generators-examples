import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateOrderRequestSchema,
  CustomerTokenCreationRequestSchema,
  SessionSchema,
  SessionCreateSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .delete(
    '/payments/v1/authorizations/:authorizationToken',
    sValidator('param', v.object({ authorizationToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/customer-token',
    sValidator('param', v.object({ authorizationToken: v.string() })),
    sValidator('json', CustomerTokenCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/order',
    sValidator('param', v.object({ authorizationToken: v.string() })),
    sValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payments/v1/sessions', sValidator('json', SessionCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payments/v1/sessions/:session_id',
    sValidator('param', v.object({ session_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/sessions/:session_id',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
