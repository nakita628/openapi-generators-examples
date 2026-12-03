import { Hono } from 'hono'
import { postDocumentsExportHandler } from '../routes'

export const documentsExportHandler = new Hono().post(
  '/documents.export',
  postDocumentsExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
