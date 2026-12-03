import { Hono } from 'hono'
import { getViberServiceMsgExternalIdHandler } from '../routes'

export const viberServiceMsgHandler = new Hono().get(
  '/viber_service_msg/:external_id',
  getViberServiceMsgExternalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
