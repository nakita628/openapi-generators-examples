import { Hono } from 'hono'
import { postTemplatesListHandler } from '../routes'

export const templatesListHandler = new Hono().post(
  '/templates.list',
  postTemplatesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
