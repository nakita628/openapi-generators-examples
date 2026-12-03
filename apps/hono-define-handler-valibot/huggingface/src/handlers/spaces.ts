import { Hono } from 'hono'
import { getSpacesNamespaceRepoResolveRevPathHandler } from '../routes'

export const spacesHandler = new Hono().get(
  '/spaces/:namespace/:repo/resolve/:rev/:path',
  getSpacesNamespaceRepoResolveRevPathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
