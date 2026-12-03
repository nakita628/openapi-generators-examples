import { Hono } from 'hono'
import { getMetadataReportTypeColumnsHandler } from '../routes'

export const metadataHandler = new Hono().get(
  '/metadata/:reportType/columns',
  getMetadataReportTypeColumnsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
