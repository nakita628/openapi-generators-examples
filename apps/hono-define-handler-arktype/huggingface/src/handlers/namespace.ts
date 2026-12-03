import { Hono } from 'hono'
import {
  getNamespaceRepoResolveRevPathHandler,
  postNamespaceRepoAskAccessHandler,
  getNamespaceRepoUserAccessReportHandler,
} from '../routes'

export const namespaceHandler = new Hono()
  .get(
    '/:namespace/:repo/resolve/:rev/:path',
    getNamespaceRepoResolveRevPathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:namespace/:repo/ask-access',
    postNamespaceRepoAskAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:namespace/:repo/user-access-report',
    getNamespaceRepoUserAccessReportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
