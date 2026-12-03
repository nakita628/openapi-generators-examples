import { Hono } from 'hono'
import { postStringToFileHandler } from '../routes'

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  postStringToFileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
