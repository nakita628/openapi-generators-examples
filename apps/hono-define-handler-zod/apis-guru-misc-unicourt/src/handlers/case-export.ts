import { Hono } from 'hono'
import {
  getCaseExportCallbacksHandler,
  getCaseExportCallbacksCaseExportCallbackIdHandler,
  getCaseExportCaseIdHandler,
} from '../routes'

export const caseExportHandler = new Hono()
  .get(
    '/caseExport/callbacks',
    getCaseExportCallbacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/caseExport/callbacks/:caseExportCallbackId',
    getCaseExportCallbacksCaseExportCallbackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/caseExport/:caseId',
    getCaseExportCaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
