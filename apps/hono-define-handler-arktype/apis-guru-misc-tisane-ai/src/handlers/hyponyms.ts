import { Hono } from 'hono'
import { getHyponymsHandler } from '../routes'

export const hyponymsHandler = new Hono().get(
  '/hyponyms',
  getHyponymsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
