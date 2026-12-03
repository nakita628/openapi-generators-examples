import { Hono } from 'hono'
import { getBadWordsHandler } from '../routes'

export const badWordsHandler = new Hono().get(
  '/badWords',
  getBadWordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
