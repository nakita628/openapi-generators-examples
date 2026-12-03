import { Hono } from 'hono'
import {
  postV1BehaviorHandler,
  getV1ChecksHandler,
  postV1ChecksHandler,
  getV1ChecksHealthHandler,
  getV1ChecksCheckIdHandler,
  getV1ChecksCheckIdDetailsHandler,
  getV1ChecksCheckIdPdfHandler,
  postV1ChecksCheckIdPdfHandler,
  getV1ConfigHandler,
  putV1ConfigHandler,
  postV1ConfigHandler,
  deleteV1ConfigHandler,
  getV1ContinuousChecksHandler,
  postV1ContinuousChecksHandler,
  getV1ContinuousChecksContinuousCheckIdHandler,
  putV1ContinuousChecksContinuousCheckIdHandler,
  getV1ContinuousChecksContinuousCheckIdHistoryHandler,
  getV1HooksHandler,
  postV1HooksHandler,
  putV1HooksHookIdHandler,
  deleteV1HooksHookIdHandler,
  getV1ReportsHandler,
  postV1ReportsHandler,
  getV1ReportsReportIdHandler,
  postV1ReportsReportIdUploadHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/behavior',
    postV1BehaviorHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/checks',
    getV1ChecksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/checks',
    postV1ChecksHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/checks/health',
    getV1ChecksHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/checks/:check_id',
    getV1ChecksCheckIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/checks/:check_id/details',
    getV1ChecksCheckIdDetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/checks/:check_id/pdf',
    getV1ChecksCheckIdPdfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/checks/:check_id/pdf',
    postV1ChecksCheckIdPdfHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/config',
    getV1ConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/config',
    putV1ConfigHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/config',
    postV1ConfigHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/config',
    deleteV1ConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/continuous-checks',
    getV1ContinuousChecksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/continuous-checks',
    postV1ContinuousChecksHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/continuous-checks/:continuous_check_id',
    getV1ContinuousChecksContinuousCheckIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/continuous-checks/:continuous_check_id',
    putV1ContinuousChecksContinuousCheckIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/continuous-checks/:continuous_check_id/history',
    getV1ContinuousChecksContinuousCheckIdHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/hooks',
    getV1HooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hooks',
    postV1HooksHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/hooks/:hook_id',
    putV1HooksHookIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/hooks/:hook_id',
    deleteV1HooksHookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reports',
    getV1ReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reports',
    postV1ReportsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reports/:report_id',
    getV1ReportsReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reports/:report_id/upload',
    postV1ReportsReportIdUploadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
