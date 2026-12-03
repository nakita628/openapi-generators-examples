import { Hono } from 'hono'
import { getAllocationsHandler } from '../routes'

export const allocationsHandler = new Hono().get(
  '/allocations',
  getAllocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
