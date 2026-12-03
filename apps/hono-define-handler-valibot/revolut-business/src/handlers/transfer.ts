import { Hono } from 'hono'
import { postTransferHandler } from '../routes'

export const transferHandler = new Hono().post(
  '/transfer',
  postTransferHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
