import { Hono } from 'hono'
import { postConvertImageHandler } from '../routes'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  postConvertImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
