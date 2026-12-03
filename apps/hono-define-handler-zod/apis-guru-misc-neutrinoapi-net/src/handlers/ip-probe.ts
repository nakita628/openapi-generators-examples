import { Hono } from 'hono'
import { getIpProbeHandler } from '../routes'

export const ipProbeHandler = new Hono().get(
  '/ip-probe',
  getIpProbeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
