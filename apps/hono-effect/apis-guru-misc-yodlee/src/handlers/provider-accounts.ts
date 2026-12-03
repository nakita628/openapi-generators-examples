import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ProviderAccountPreferencesRequestSchema,
  ProviderAccountRequestSchema,
} from '../components'

export const providerAccountsHandler = new Hono()
  .get(
    '/providerAccounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          providerIds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ providerAccountIds: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProviderAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/profile',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ providerAccountId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/:providerAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerAccountId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providerAccounts/:providerAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerAccountId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts/:providerAccountId/preferences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerAccountId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProviderAccountPreferencesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
