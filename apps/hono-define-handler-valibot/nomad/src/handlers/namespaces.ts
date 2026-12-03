import { Hono } from 'hono'
import { getNamespacesHandler } from '../routes'

export const namespacesHandler = new Hono().get(
  '/namespaces',
  getNamespacesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
