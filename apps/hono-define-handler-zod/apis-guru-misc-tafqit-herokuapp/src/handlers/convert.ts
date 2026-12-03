import { Hono } from 'hono'
import { postConvertHandler } from '../routes'

export const convertHandler = new Hono().post(
  '/convert',
  postConvertHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
