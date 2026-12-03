import { Hono } from 'hono'
import {
  getFileVersionRetentionsHandler,
  getFileVersionRetentionsFileVersionRetentionIdHandler,
} from '../routes'

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    getFileVersionRetentionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file_version_retentions/:file_version_retention_id',
    getFileVersionRetentionsFileVersionRetentionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
