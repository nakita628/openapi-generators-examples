import { Hono } from 'hono'
import { postTemplatesDuplicateHandler } from '../routes'

export const templatesDuplicateHandler = new Hono().post(
  '/templates.duplicate',
  postTemplatesDuplicateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
