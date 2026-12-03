import { Hono } from 'hono'
import { getUserMaxResultsHandler } from '../routes'

export const userMaxResultsHandler = new Hono().get(
  '/user#maxResults',
  getUserMaxResultsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
