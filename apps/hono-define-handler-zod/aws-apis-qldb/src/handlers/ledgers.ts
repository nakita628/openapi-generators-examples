import { Hono } from 'hono'
import {
  getLedgersNameJournalKinesisStreamsStreamIdHandler,
  deleteLedgersNameJournalKinesisStreamsStreamIdHandler,
  getLedgersHandler,
  postLedgersHandler,
  getLedgersNameHandler,
  deleteLedgersNameHandler,
  patchLedgersNameHandler,
  getLedgersNameJournalS3ExportsExportIdHandler,
  getLedgersNameJournalS3ExportsHandler,
  postLedgersNameJournalS3ExportsHandler,
  postLedgersNameBlockHandler,
  postLedgersNameDigestHandler,
  postLedgersNameRevisionHandler,
  getLedgersNameJournalKinesisStreamsHandler,
  postLedgersNameJournalKinesisStreamsHandler,
  patchLedgersNamePermissionsModeHandler,
} from '../routes'

export const ledgersHandler = new Hono()
  .get(
    '/ledgers/:name/journal-kinesis-streams/:streamId',
    getLedgersNameJournalKinesisStreamsStreamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ledgers/:name/journal-kinesis-streams/:streamId',
    deleteLedgersNameJournalKinesisStreamsStreamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledgers',
    getLedgersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledgers',
    postLedgersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledgers/:name',
    getLedgersNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ledgers/:name',
    deleteLedgersNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ledgers/:name',
    patchLedgersNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledgers/:name/journal-s3-exports/:exportId',
    getLedgersNameJournalS3ExportsExportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledgers/:name/journal-s3-exports',
    getLedgersNameJournalS3ExportsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledgers/:name/journal-s3-exports',
    postLedgersNameJournalS3ExportsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledgers/:name/block',
    postLedgersNameBlockHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledgers/:name/digest',
    postLedgersNameDigestHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledgers/:name/revision',
    postLedgersNameRevisionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledgers/:name/journal-kinesis-streams',
    getLedgersNameJournalKinesisStreamsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledgers/:name/journal-kinesis-streams',
    postLedgersNameJournalKinesisStreamsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ledgers/:name/permissions-mode',
    patchLedgersNamePermissionsModeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
