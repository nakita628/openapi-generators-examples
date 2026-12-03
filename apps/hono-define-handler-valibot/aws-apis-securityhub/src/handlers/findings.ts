import { Hono } from 'hono'
import {
  postFindingsImportHandler,
  patchFindingsBatchupdateHandler,
  postFindingsHandler,
  patchFindingsHandler,
} from '../routes'

export const findingsHandler = new Hono()
  .post(
    '/findings/import',
    postFindingsImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/findings/batchupdate',
    patchFindingsBatchupdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/findings',
    postFindingsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/findings',
    patchFindingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
