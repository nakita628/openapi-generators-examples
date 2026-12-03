import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateDeliveryPoolSchema,
  DeliveryPoolHoursSchema,
  EstimatedTimeSchema,
  PatchDeliveryPoolSchema,
} from '../components'

export const deliveryHandler = new Hono()
  .get(
    '/delivery/estimate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          restaurantReference: Schema.String,
          toLat: Schema.optionalKey(Schema.String),
          toLon: Schema.optionalKey(Schema.String),
          toPostcode: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/delivery/pools', (c) => { throw new Error('Not implemented') })
  .post(
    '/delivery/pools',
    sValidator('json', Schema.toStandardSchemaV1(CreateDeliveryPoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools/:deliveryPoolId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDeliveryPoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delivery/pools/:deliveryPoolId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchDeliveryPoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EstimatedTimeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/hours',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeliveryPoolHoursSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/restaurants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId/restaurants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          restaurants: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'A list of Just Eat restaurant ids served by the delivery pool.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ restaurants: [123, 456] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
