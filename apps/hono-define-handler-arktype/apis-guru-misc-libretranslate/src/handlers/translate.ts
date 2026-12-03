import { Hono } from 'hono'
import { postTranslateHandler } from '../routes'

export const translateHandler = new Hono().post(
  '/translate',
  postTranslateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
