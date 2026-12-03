import { Hono } from 'hono'
import { getV3MediaFileIdHandler } from '../routes'

export const v3Handler = new Hono().get(
  '/v3/media/:file_id',
  getV3MediaFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
