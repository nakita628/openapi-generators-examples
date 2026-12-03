import { Hono } from 'hono'
import { postHtmlCleanHandler } from '../routes'

export const htmlCleanHandler = new Hono().post(
  '/html-clean',
  postHtmlCleanHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
