import { Hono } from 'hono'
import {
  getV1betaAccountsHandler,
  getV1betaNameHandler,
  getV1betaParentAdSourcesHandler,
  getV1betaParentAdUnitsHandler,
  getV1betaParentAppsHandler,
  postV1betaParentMediationReportGenerateHandler,
  postV1betaParentNetworkReportGenerateHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts',
    getV1betaAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/adSources',
    getV1betaParentAdSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/adUnits',
    getV1betaParentAdUnitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/apps',
    getV1betaParentAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/mediationReport:generate',
    postV1betaParentMediationReportGenerateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/networkReport:generate',
    postV1betaParentNetworkReportGenerateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
