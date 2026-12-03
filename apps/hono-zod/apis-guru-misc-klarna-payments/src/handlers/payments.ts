import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateOrderRequestSchema,
  CustomerTokenCreationRequestSchema,
  SessionSchema,
  SessionCreateSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .delete(
    '/payments/v1/authorizations/:authorizationToken',
    sValidator('param', z.object({ authorizationToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/customer-token',
    sValidator('param', z.object({ authorizationToken: z.string() })),
    sValidator('json', CustomerTokenCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/order',
    sValidator('param', z.object({ authorizationToken: z.string() })),
    sValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payments/v1/sessions', sValidator('json', SessionCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payments/v1/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.string() })),
    sValidator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
