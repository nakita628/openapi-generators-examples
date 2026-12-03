import { Hono } from 'hono'
import { postConvertDistanceHandler } from '../routes'

export const convertDistanceHandler = new Hono().post(
  '/ConvertDistance',
  postConvertDistanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
