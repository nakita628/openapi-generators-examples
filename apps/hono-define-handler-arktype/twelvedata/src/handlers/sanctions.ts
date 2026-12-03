import { Hono } from 'hono'
import { getSanctionsSourceHandler } from '../routes'

export const sanctionsHandler = new Hono().get(
  '/sanctions/:source',
  getSanctionsSourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
