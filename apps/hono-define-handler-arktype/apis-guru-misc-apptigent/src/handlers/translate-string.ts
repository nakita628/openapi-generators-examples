import { Hono } from 'hono'
import { postTranslateStringHandler } from '../routes'

export const translateStringHandler = new Hono().post(
  '/TranslateString',
  postTranslateStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
