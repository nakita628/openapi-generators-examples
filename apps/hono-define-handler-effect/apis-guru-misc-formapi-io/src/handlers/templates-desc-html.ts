import { Hono } from 'hono'
import { postTemplatesDescHtmlHandler } from '../routes'

export const templatesDescHtmlHandler = new Hono().post(
  '/templates?desc=html',
  postTemplatesDescHtmlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
