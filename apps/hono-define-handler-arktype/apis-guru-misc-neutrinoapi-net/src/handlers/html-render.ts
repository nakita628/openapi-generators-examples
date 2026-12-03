import { Hono } from 'hono'
import { postHtmlRenderHandler } from '../routes'

export const htmlRenderHandler = new Hono().post(
  '/html-render',
  postHtmlRenderHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
