import { Hono } from 'hono'
import { postTemplatesInfoHandler } from '../routes'

export const templatesInfoHandler = new Hono().post(
  '/templates.info',
  postTemplatesInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
