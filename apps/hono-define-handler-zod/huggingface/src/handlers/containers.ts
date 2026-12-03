import { Hono } from 'hono'
import { getContainersNamespaceRepoResolvePathHandler } from '../routes'

export const containersHandler = new Hono().get(
  '/containers/:namespace/:repo/resolve/:path',
  getContainersNamespaceRepoResolvePathHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
