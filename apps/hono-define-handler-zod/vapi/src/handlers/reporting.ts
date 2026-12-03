import { Hono } from 'hono'
import {
  getReportingInsightHandler,
  postReportingInsightHandler,
  getReportingInsightIdHandler,
  deleteReportingInsightIdHandler,
  patchReportingInsightIdHandler,
  postReportingInsightIdRunHandler,
  postReportingInsightPreviewHandler,
  getReportingBoardHandler,
  postReportingBoardHandler,
  getReportingBoardDefaultMetricsOverviewHandler,
  getReportingBoardIdHandler,
  deleteReportingBoardIdHandler,
  patchReportingBoardIdHandler,
} from '../routes'

export const reportingHandler = new Hono()
  .get(
    '/reporting/insight',
    getReportingInsightHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/insight',
    postReportingInsightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reporting/insight/:id',
    getReportingInsightIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reporting/insight/:id',
    deleteReportingInsightIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/reporting/insight/:id',
    patchReportingInsightIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/insight/:id/run',
    postReportingInsightIdRunHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/insight/preview',
    postReportingInsightPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reporting/board',
    getReportingBoardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/board',
    postReportingBoardHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reporting/board/default/metrics-overview',
    getReportingBoardDefaultMetricsOverviewHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reporting/board/:id',
    getReportingBoardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reporting/board/:id',
    deleteReportingBoardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/reporting/board/:id',
    patchReportingBoardIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
