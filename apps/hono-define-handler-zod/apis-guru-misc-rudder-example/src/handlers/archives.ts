import { Hono } from 'hono'
import { getArchivesExportHandler, postArchivesImportHandler } from '../routes'

export const archivesHandler = new Hono()
  .get(
    '/archives/export',
    getArchivesExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/archives/import',
    postArchivesImportHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
