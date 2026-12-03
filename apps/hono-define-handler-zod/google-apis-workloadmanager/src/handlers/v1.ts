import { Hono } from 'hono'
import {
  postV1LocationInsightsWriteInsightHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  postV1NameExecutionsRunHandler,
  getV1NameLocationsHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  getV1ParentEvaluationsHandler,
  postV1ParentEvaluationsHandler,
  getV1ParentExecutionsHandler,
  getV1ParentResultsHandler,
  getV1ParentRulesHandler,
  getV1ParentScannedResourcesHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:location/insights:writeInsight',
    postV1LocationInsightsWriteInsightHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name/executions:run',
    postV1NameExecutionsRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/locations',
    getV1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/evaluations',
    getV1ParentEvaluationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/evaluations',
    postV1ParentEvaluationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/executions',
    getV1ParentExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/results',
    getV1ParentResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/rules',
    getV1ParentRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/scannedResources',
    getV1ParentScannedResourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
