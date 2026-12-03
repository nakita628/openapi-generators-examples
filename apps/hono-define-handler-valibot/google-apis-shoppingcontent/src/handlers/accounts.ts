import { Hono } from 'hono'
import { getAccountsAuthinfoHandler, postAccountsBatchHandler } from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/authinfo',
    getAccountsAuthinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/batch',
    postAccountsBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
