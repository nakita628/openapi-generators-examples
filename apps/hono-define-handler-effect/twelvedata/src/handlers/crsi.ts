import { Hono } from 'hono'
import { getCrsiHandler } from '../routes'

export const crsiHandler = new Hono().get(
  '/crsi',
  getCrsiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
