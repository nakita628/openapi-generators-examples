import { Hono } from 'hono'
import { getGroundstationHandler } from '../routes'

export const groundstationHandler = new Hono().get(
  '/groundstation',
  getGroundstationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
