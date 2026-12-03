import { Hono } from 'hono'
import { postTransferRoutesCalculateHandler } from '../routes'

export const transferRoutesHandler = new Hono().post(
  '/transferRoutes/calculate',
  postTransferRoutesCalculateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
