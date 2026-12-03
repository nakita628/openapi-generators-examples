import { Hono } from 'hono'
import { getRelatedSearchesHandler } from '../routes'

export const relatedSearchesHandler = new Hono().get(
  '/related_searches',
  getRelatedSearchesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
