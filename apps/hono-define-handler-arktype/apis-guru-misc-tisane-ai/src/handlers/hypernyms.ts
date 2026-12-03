import { Hono } from 'hono'
import { getHypernymsHandler } from '../routes'

export const hypernymsHandler = new Hono().get(
  '/hypernyms',
  getHypernymsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
