import { Hono } from 'hono'
import {
  postExportReportingDataEnqueueHandler,
  getExportReportingDataJobIdentifierHandler,
  getExportReportingDataGetDatasetsHandler,
  postExportContentDataHandler,
  getExportContentDataJobIdentifierHandler,
  postExportCancelJobIdentifierHandler,
  getExportWorkflowsIdHandler,
} from '../routes'

export const exportHandler = new Hono()
  .post(
    '/export/reporting_data/enqueue',
    postExportReportingDataEnqueueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/reporting_data/:job_identifier',
    getExportReportingDataJobIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/reporting_data/get_datasets',
    getExportReportingDataGetDatasetsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/export/content/data',
    postExportContentDataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/content/data/:job_identifier',
    getExportContentDataJobIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/export/cancel/:job_identifier',
    postExportCancelJobIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/workflows/:id',
    getExportWorkflowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
