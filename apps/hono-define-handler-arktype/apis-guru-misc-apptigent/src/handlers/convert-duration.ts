import { Hono } from 'hono'
import { postConvertDurationHandler } from '../routes'

export const convertDurationHandler = new Hono().post(
  '/ConvertDuration',
  postConvertDurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
