import { Hono } from 'hono'
import { getOpenaiDetailsHandler, getOpenaiSearchHandler } from '../routes'

export const openaiHandler = new Hono()
  .get(
    '/openai/details',
    getOpenaiDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/openai/search',
    getOpenaiSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
