import { Hono } from 'hono'
import { getAdoscHandler } from '../routes'

export const adoscHandler = new Hono().get(
  '/adosc',
  getAdoscHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
