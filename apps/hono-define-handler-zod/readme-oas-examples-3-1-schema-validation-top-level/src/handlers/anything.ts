import { Hono } from 'hono'
import { getAnythingNumbersHandler } from '../routes'

export const anythingHandler = new Hono().get(
  '/anything/numbers',
  getAnythingNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
