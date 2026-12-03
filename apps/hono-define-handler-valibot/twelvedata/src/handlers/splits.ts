import { Hono } from 'hono'
import { getSplitsHandler } from '../routes'

export const splitsHandler = new Hono().get(
  '/splits',
  getSplitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
