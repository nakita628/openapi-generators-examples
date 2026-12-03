import { Hono } from 'hono'
import { getScriptLanguageHandler } from '../routes'

export const scriptLanguageHandler = new Hono().get(
  '/_script_language',
  getScriptLanguageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
