import { Hono } from 'hono'
import { postConvertAreaHandler } from '../routes'

export const convertAreaHandler = new Hono().post(
  '/ConvertArea',
  postConvertAreaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
