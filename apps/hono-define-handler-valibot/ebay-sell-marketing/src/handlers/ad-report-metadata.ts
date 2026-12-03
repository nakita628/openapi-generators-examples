import { Hono } from 'hono'
import { getAdReportMetadataHandler, getAdReportMetadataReportTypeHandler } from '../routes'

export const adReportMetadataHandler = new Hono()
  .get(
    '/ad_report_metadata',
    getAdReportMetadataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_report_metadata/:report_type',
    getAdReportMetadataReportTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
