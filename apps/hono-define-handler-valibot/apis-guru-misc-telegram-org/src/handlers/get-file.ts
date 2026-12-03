import { Hono } from 'hono'
import { postGetFileHandler } from '../routes'

export const getFileHandler = new Hono().post(
  '/getFile',
  postGetFileHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
