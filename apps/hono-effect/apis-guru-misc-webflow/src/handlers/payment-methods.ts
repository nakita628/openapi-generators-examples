import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema, PatchPaymentMethodIdSchema, PostPaymentMethodsSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/paymentMethods',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostPaymentMethodsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/paymentMethods', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentMethods/:paymentMethodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentMethods/:paymentMethodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/paymentMethods/:paymentMethodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentMethods/:paymentMethodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchPaymentMethodIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
