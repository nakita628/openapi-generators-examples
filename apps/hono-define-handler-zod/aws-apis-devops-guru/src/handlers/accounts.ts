import { Hono } from 'hono'
import {
  getAccountsHealthHandler,
  postAccountsOverviewHandler,
  getAccountsHealthResourceCollectionResourceCollectionTypeHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/health',
    getAccountsHealthHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/overview',
    postAccountsOverviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/health/resource-collection/:ResourceCollectionType',
    getAccountsHealthResourceCollectionResourceCollectionTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
