import { Hono } from 'hono'
import { getActionExportImageHandler, postActionExportImageHandler } from '../routes'

export const actionExportImageHandler = new Hono()
  .get(
    '/#Action=ExportImage',
    getActionExportImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ExportImage',
    postActionExportImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
