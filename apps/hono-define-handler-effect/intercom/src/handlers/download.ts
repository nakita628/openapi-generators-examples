import { Hono } from 'hono'
import {
  getDownloadReportingDataJobIdentifierHandler,
  getDownloadContentDataJobIdentifierHandler,
} from '../routes'

export const downloadHandler = new Hono()
  .get(
    '/download/reporting_data/:job_identifier',
    getDownloadReportingDataJobIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/download/content/data/:job_identifier',
    getDownloadContentDataJobIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
