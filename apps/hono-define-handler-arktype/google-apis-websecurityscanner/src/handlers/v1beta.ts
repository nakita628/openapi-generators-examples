import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  postV1betaNameStartHandler,
  postV1betaNameStopHandler,
  getV1betaParentCrawledUrlsHandler,
  getV1betaParentFindingTypeStatsHandler,
  getV1betaParentFindingsHandler,
  getV1betaParentScanConfigsHandler,
  postV1betaParentScanConfigsHandler,
  getV1betaParentScanRunsHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta/:name',
    deleteV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta/:name',
    patchV1betaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:start',
    postV1betaNameStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:stop',
    postV1betaNameStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/crawledUrls',
    getV1betaParentCrawledUrlsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/findingTypeStats',
    getV1betaParentFindingTypeStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/findings',
    getV1betaParentFindingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/scanConfigs',
    getV1betaParentScanConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/scanConfigs',
    postV1betaParentScanConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/scanRuns',
    getV1betaParentScanRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
