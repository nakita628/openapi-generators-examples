import { Hono } from 'hono'
import {
  getDatasetsNamespaceRepoResolveRevPathHandler,
  postDatasetsNamespaceRepoAskAccessHandler,
  getDatasetsNamespaceRepoUserAccessReportHandler,
} from '../routes'

export const datasetsHandler = new Hono()
  .get(
    '/datasets/:namespace/:repo/resolve/:rev/:path',
    getDatasetsNamespaceRepoResolveRevPathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasets/:namespace/:repo/ask-access',
    postDatasetsNamespaceRepoAskAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:namespace/:repo/user-access-report',
    getDatasetsNamespaceRepoUserAccessReportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
