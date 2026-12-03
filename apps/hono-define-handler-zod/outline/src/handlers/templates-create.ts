import { Hono } from 'hono'
import { postTemplatesCreateHandler } from '../routes'

export const templatesCreateHandler = new Hono().post(
  '/templates.create',
  postTemplatesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
