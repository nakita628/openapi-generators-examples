import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('json', UserTransactionsRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/financial_data/refresh',
    sValidator('json', UserFinancialDataRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/create',
    sValidator(
      'header',
      z.object({ 'plaid-new-user-api-enabled': z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', UserCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/get',
    sValidator(
      'header',
      z.object({ 'plaid-new-user-api-enabled': z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', UserGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/identity/remove',
    sValidator(
      'header',
      z.object({ 'plaid-new-user-api-enabled': z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', UserIdentityRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/update',
    sValidator(
      'header',
      z.object({ 'plaid-new-user-api-enabled': z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', UserUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/remove',
    sValidator(
      'header',
      z.object({ 'plaid-new-user-api-enabled': z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', UserRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/products/terminate',
    sValidator('json', UserProductsTerminateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/transfer/limits/get',
    sValidator('json', UserTransferLimitsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/items/get', sValidator('json', UserItemsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/items/associate', sValidator('json', UserItemsAssociateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/items/remove', sValidator('json', UserItemsRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/third_party_token/create',
    sValidator('json', UserThirdPartyTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/third_party_token/remove',
    sValidator('json', UserThirdPartyTokenRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
