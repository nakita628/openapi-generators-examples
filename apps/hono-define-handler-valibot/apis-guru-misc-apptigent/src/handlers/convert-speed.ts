import { Hono } from 'hono'
import { postConvertSpeedHandler } from '../routes'

export const convertSpeedHandler = new Hono().post(
  '/ConvertSpeed',
  postConvertSpeedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
