import { Hono } from 'hono'
import {
  getAccountsApiKeySecretsHandler,
  postAccountsApiKeySecretsHandler,
  getAccountsApiKeySecretsSecretIdHandler,
  deleteAccountsApiKeySecretsSecretIdHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:api_key/secrets',
    getAccountsApiKeySecretsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:api_key/secrets',
    postAccountsApiKeySecretsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:api_key/secrets/:secret_id',
    getAccountsApiKeySecretsSecretIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:api_key/secrets/:secret_id',
    deleteAccountsApiKeySecretsSecretIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
