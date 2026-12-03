import { Hono } from 'hono'
import { getPrioritiesHandler } from '../routes'

export const prioritiesHandler = new Hono().get(
  '/priorities',
  getPrioritiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
