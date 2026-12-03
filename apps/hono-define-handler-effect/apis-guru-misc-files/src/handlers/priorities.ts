import { Hono } from 'hono'
import { getPrioritiesHandler } from '../routes'

export const prioritiesHandler = new Hono().get(
  '/priorities',
  getPrioritiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
