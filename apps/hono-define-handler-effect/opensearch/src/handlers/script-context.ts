import { Hono } from 'hono'
import { getScriptContextHandler } from '../routes'

export const scriptContextHandler = new Hono().get(
  '/_script_context',
  getScriptContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
