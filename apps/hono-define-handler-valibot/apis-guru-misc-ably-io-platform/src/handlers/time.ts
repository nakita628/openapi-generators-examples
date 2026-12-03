import { Hono } from 'hono'
import { getTimeHandler } from '../routes'

export const timeHandler = new Hono().get(
  '/time',
  getTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
