import { Hono } from 'hono'
import { postDocumentsImportHandler } from '../routes'

export const documentsImportHandler = new Hono().post(
  '/documents.import',
  postDocumentsImportHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
