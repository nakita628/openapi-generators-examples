import { Hono } from 'hono'
import { postTemplatesDeleteHandler } from '../routes'

export const templatesDeleteHandler = new Hono().post(
  '/templates.delete',
  postTemplatesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
