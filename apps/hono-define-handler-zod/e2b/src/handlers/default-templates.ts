import { Hono } from 'hono'
import { getDefaultTemplatesHandler } from '../routes'

export const defaultTemplatesHandler = new Hono().get(
  '/default-templates',
  getDefaultTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
)
