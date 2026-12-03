import { Hono } from 'hono'
import { getAiNewsHandler } from '../routes'

export const aiHandler = new Hono().get(
  '/ai/news',
  getAiNewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
