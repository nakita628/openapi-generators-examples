import { Hono } from 'hono'
import { getFaxesHandler } from '../routes'

export const faxesHandler = new Hono().get(
  '/faxes',
  getFaxesHandler(async (c) => { throw new Error('Not implemented') }),
)
