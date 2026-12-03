import { Hono } from 'hono'
import { getSarextHandler } from '../routes'

export const sarextHandler = new Hono().get(
  '/sarext',
  getSarextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
