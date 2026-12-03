import { Hono } from 'hono'
import { getMaxindexHandler } from '../routes'

export const maxindexHandler = new Hono().get(
  '/maxindex',
  getMaxindexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
