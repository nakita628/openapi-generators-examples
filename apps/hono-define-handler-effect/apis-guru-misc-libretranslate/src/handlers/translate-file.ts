import { Hono } from 'hono'
import { postTranslateFileHandler } from '../routes'

export const translateFileHandler = new Hono().post(
  '/translate_file',
  postTranslateFileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
