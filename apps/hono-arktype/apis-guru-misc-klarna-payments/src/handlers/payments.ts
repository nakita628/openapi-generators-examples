import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateOrderRequestSchema,
  CustomerTokenCreationRequestSchema,
  SessionSchema,
  SessionCreateSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .delete(
    '/payments/v1/authorizations/:authorizationToken',
    sValidator('param', type({ authorizationToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/customer-token',
    sValidator('param', type({ authorizationToken: 'string' })),
    sValidator('json', CustomerTokenCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/order',
    sValidator('param', type({ authorizationToken: 'string' })),
    sValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payments/v1/sessions', sValidator('json', SessionCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payments/v1/sessions/:session_id',
    sValidator('param', type({ session_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/sessions/:session_id',
    sValidator('param', type({ session_id: 'string' })),
    sValidator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
