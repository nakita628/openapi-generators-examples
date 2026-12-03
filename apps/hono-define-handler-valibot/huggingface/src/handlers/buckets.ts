import { Hono } from 'hono'
import { getBucketsNamespaceRepoResolvePathHandler } from '../routes'

export const bucketsHandler = new Hono().get(
  '/buckets/:namespace/:repo/resolve/:path',
  getBucketsNamespaceRepoResolvePathHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
