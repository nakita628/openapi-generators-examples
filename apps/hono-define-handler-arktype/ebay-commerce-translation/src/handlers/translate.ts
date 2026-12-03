import { Hono } from 'hono'
import { postTranslateHandler } from '../routes'

export const translateHandler = new Hono().post(
  '/translate',
  postTranslateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
