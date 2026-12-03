import { Hono } from 'hono'
import { postTemplatesRestoreHandler } from '../routes'

export const templatesRestoreHandler = new Hono().post(
  '/templates.restore',
  postTemplatesRestoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
