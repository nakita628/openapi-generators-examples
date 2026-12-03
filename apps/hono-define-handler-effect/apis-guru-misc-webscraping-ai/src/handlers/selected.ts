import { Hono } from 'hono'
import { getSelectedHandler } from '../routes'

export const selectedHandler = new Hono().get(
  '/selected',
  getSelectedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
