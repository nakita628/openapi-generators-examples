import { Hono } from 'hono'
import { getTemplatesHandler } from '../routes'

export const templatesHandler = new Hono().get(
  '/Templates',
  getTemplatesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
