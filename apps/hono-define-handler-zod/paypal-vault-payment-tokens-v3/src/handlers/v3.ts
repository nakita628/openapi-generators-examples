import { Hono } from 'hono'
import {
  getV3VaultPaymentTokensHandler,
  postV3VaultPaymentTokensHandler,
  getV3VaultPaymentTokensIdHandler,
  deleteV3VaultPaymentTokensIdHandler,
  postV3VaultSetupTokensHandler,
  getV3VaultSetupTokensIdHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/vault/payment-tokens',
    getV3VaultPaymentTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/vault/payment-tokens',
    postV3VaultPaymentTokensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/vault/payment-tokens/:id',
    getV3VaultPaymentTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/vault/payment-tokens/:id',
    deleteV3VaultPaymentTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/vault/setup-tokens',
    postV3VaultSetupTokensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/vault/setup-tokens/:id',
    getV3VaultSetupTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
