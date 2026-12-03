import { Hono } from 'hono'
import { getPipsHandler } from '../routes'

export const pipsHandler = new Hono().get(
  '/pips',
  getPipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
