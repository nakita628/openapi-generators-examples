import { Hono } from 'hono'
import { postUsAutocompletionsHandler } from '../routes'

export const usAutocompletionsHandler = new Hono().post(
  '/us_autocompletions',
  postUsAutocompletionsHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
)
