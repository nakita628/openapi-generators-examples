import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateOrderRequestSchema,
  CustomerTokenCreationRequestSchema,
  SessionSchema,
  SessionCreateSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .delete(
    '/payments/v1/authorizations/:authorizationToken',
    tbValidator('param', Type.Object({ authorizationToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/customer-token',
    tbValidator('param', Type.Object({ authorizationToken: Type.String() })),
    tbValidator('json', CustomerTokenCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/order',
    tbValidator('param', Type.Object({ authorizationToken: Type.String() })),
    tbValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payments/v1/sessions', tbValidator('json', SessionCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payments/v1/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
