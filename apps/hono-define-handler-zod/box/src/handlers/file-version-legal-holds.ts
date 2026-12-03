import { Hono } from 'hono'
import {
  getFileVersionLegalHoldsFileVersionLegalHoldIdHandler,
  getFileVersionLegalHoldsHandler,
} from '../routes'

export const fileVersionLegalHoldsHandler = new Hono()
  .get(
    '/file_version_legal_holds/:file_version_legal_hold_id',
    getFileVersionLegalHoldsFileVersionLegalHoldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file_version_legal_holds',
    getFileVersionLegalHoldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
