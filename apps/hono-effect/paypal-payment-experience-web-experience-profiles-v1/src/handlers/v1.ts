import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PatchRequestSchema, WebProfileSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/payment-experience/web-profiles', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/payment-experience/web-profiles',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'paypal-request-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-experience/web-profiles/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-experience/web-profiles/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WebProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-experience/web-profiles/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/payment-experience/web-profiles/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
