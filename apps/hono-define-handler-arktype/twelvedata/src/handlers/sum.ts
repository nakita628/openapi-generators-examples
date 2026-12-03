import { Hono } from 'hono'
import { getSumHandler } from '../routes'

export const sumHandler = new Hono().get(
  '/sum',
  getSumHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
