import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('json', UserTransactionsRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/financial_data/refresh',
    tbValidator('json', UserFinancialDataRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/create',
    tbValidator(
      'header',
      Type.Object({
        'plaid-new-user-api-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', UserCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/get',
    tbValidator(
      'header',
      Type.Object({
        'plaid-new-user-api-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', UserGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/identity/remove',
    tbValidator(
      'header',
      Type.Object({
        'plaid-new-user-api-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', UserIdentityRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/update',
    tbValidator(
      'header',
      Type.Object({
        'plaid-new-user-api-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', UserUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/remove',
    tbValidator(
      'header',
      Type.Object({
        'plaid-new-user-api-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', UserRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/products/terminate',
    tbValidator('json', UserProductsTerminateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/transfer/limits/get',
    tbValidator('json', UserTransferLimitsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/items/get', tbValidator('json', UserItemsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/items/associate', tbValidator('json', UserItemsAssociateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/items/remove', tbValidator('json', UserItemsRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/third_party_token/create',
    tbValidator('json', UserThirdPartyTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/third_party_token/remove',
    tbValidator('json', UserThirdPartyTokenRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
