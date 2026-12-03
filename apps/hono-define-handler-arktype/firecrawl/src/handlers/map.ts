import { Hono } from 'hono'
import { postMapHandler } from '../routes'

export const mapHandler = new Hono().post(
  '/map',
  postMapHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
