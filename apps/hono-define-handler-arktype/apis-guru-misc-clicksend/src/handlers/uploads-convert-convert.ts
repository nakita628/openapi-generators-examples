import { Hono } from 'hono'
import { postUploadsConvertConvertHandler } from '../routes'

export const uploadsConvertConvertHandler = new Hono().post(
  '/uploads?convert=:convert',
  postUploadsConvertConvertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
