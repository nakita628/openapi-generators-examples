import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PrepaidSettingsInfoSchema, SubscriptionProfileSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get('/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
