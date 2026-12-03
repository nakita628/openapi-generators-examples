import { Hono } from 'hono'
import { postV1RenderSyncHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/render/sync',
  postV1RenderSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
