import { Hono } from 'hono'
import { getJournalS3ExportsHandler } from '../routes'

export const journalS3ExportsHandler = new Hono().get(
  '/journal-s3-exports',
  getJournalS3ExportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
