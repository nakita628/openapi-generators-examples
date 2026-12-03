import { Hono } from 'hono'
import { postTemplatesUpdateHandler } from '../routes'

export const templatesUpdateHandler = new Hono().post(
  '/templates.update',
  postTemplatesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
