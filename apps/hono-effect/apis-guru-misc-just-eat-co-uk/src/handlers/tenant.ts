import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateAttemptedDeliverySchema,
  ResolveAttemptedDeliveryRedeliverSchema,
} from '../components'

export const tenantHandler = new Hono()
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, orderId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAttemptedDeliverySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, orderId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResolveAttemptedDeliveryRedeliverSchema)),
    (c) => { throw new Error('Not implemented') },
  )
