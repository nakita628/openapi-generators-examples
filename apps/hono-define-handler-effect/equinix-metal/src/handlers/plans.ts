import { Hono } from 'hono'
import { getPlansHandler } from '../routes'

export const plansHandler = new Hono().get(
  '/plans',
  getPlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
