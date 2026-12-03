import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateOrderRequestSchema,
  CustomerTokenCreationRequestSchema,
  SessionSchema,
  SessionCreateSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .delete(
    '/payments/v1/authorizations/:authorizationToken',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ authorizationToken: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/customer-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ authorizationToken: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerTokenCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/order',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ authorizationToken: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/sessions',
    sValidator('json', Schema.toStandardSchemaV1(SessionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/v1/sessions/:session_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/sessions/:session_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
