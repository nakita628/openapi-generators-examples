import { Hono } from 'hono'
import { getVillagersHandler } from '../routes'

export const villagersHandler = new Hono().get(
  '/villagers',
  getVillagersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
