import { Hono } from 'hono'
import { getAccountTypesHandler, getAccountTypesIdAccountTypeHandler } from '../routes'

export const accountTypesHandler = new Hono()
  .get(
    '/account_types',
    getAccountTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account_types/:id_account_type',
    getAccountTypesIdAccountTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
