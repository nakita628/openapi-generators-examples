import { Hono } from 'hono'
import { getThumbnailStatusRealmIdStrFilenameHandler } from '../routes'

export const thumbnailHandler = new Hono().get(
  '/thumbnail/status/:realm_id_str/:filename',
  getThumbnailStatusRealmIdStrFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
