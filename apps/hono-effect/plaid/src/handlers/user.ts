import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UserCreateRequestSchema,
  UserGetRequestSchema,
  UserIdentityRemoveRequestSchema,
  UserUpdateRequestSchema,
  UserRemoveRequestSchema,
  UserProductsTerminateRequestSchema,
  UserThirdPartyTokenCreateRequestSchema,
  UserThirdPartyTokenRemoveRequestSchema,
  UserTransferLimitsGetRequestSchema,
  UserItemsGetRequestSchema,
  UserItemsAssociateRequestSchema,
  UserItemsRemoveRequestSchema,
  UserTransactionsRefreshRequestSchema,
  UserFinancialDataRefreshRequestSchema,
} from '../components'

export const userHandler = new Hono()
  .post(
    '/user/transactions/refresh',
    sValidator('json', Schema.toStandardSchemaV1(UserTransactionsRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/financial_data/refresh',
    sValidator('json', Schema.toStandardSchemaV1(UserFinancialDataRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plaid-new-user-api-enabled': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/get',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plaid-new-user-api-enabled': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/identity/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plaid-new-user-api-enabled': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserIdentityRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/update',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plaid-new-user-api-enabled': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plaid-new-user-api-enabled': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/products/terminate',
    sValidator('json', Schema.toStandardSchemaV1(UserProductsTerminateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/transfer/limits/get',
    sValidator('json', Schema.toStandardSchemaV1(UserTransferLimitsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/items/get',
    sValidator('json', Schema.toStandardSchemaV1(UserItemsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/items/associate',
    sValidator('json', Schema.toStandardSchemaV1(UserItemsAssociateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/items/remove',
    sValidator('json', Schema.toStandardSchemaV1(UserItemsRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/third_party_token/create',
    sValidator('json', Schema.toStandardSchemaV1(UserThirdPartyTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/third_party_token/remove',
    sValidator('json', Schema.toStandardSchemaV1(UserThirdPartyTokenRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
