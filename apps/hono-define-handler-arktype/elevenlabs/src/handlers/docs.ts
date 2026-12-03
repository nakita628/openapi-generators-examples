import { Hono } from 'hono'
import { getDocsHandler } from '../routes'

export const docsHandler = new Hono().get(
  '/docs',
  getDocsHandler(async (c) => { throw new Error('Not implemented') }),
)
