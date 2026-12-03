import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateCheckoutSessionRequestSchema,
  CheckoutSessionPatchSessionRequestSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCheckoutSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:sessionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ sessionResult: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:sessionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CheckoutSessionPatchSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
