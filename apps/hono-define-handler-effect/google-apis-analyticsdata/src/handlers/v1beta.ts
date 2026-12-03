import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  postV1betaNameQueryHandler,
  getV1betaParentAudienceExportsHandler,
  postV1betaParentAudienceExportsHandler,
  postV1betaPropertyBatchRunPivotReportsHandler,
  postV1betaPropertyBatchRunReportsHandler,
  postV1betaPropertyCheckCompatibilityHandler,
  postV1betaPropertyRunPivotReportHandler,
  postV1betaPropertyRunRealtimeReportHandler,
  postV1betaPropertyRunReportHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:query',
    postV1betaNameQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/audienceExports',
    getV1betaParentAudienceExportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/audienceExports',
    postV1betaParentAudienceExportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:property:batchRunPivotReports',
    postV1betaPropertyBatchRunPivotReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:property:batchRunReports',
    postV1betaPropertyBatchRunReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:property:checkCompatibility',
    postV1betaPropertyCheckCompatibilityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:property:runPivotReport',
    postV1betaPropertyRunPivotReportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:property:runRealtimeReport',
    postV1betaPropertyRunRealtimeReportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:property:runReport',
    postV1betaPropertyRunReportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
