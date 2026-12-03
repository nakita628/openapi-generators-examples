import { Hono } from 'hono'
import { postStartExportHandler } from '../routes'

export const startExportHandler = new Hono().post(
  '/StartExport',
  postStartExportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
