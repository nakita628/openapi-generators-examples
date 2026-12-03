import { Hono } from 'hono'
import { postManagedDataIdentifiersListHandler } from '../routes'

export const managedDataIdentifiersHandler = new Hono().post(
  '/managed-data-identifiers/list',
  postManagedDataIdentifiersListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
