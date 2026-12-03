import { Hono } from 'hono'
import { getPortsHandler, getPortsIdHandler } from '../routes'

export const portsHandler = new Hono()
  .get(
    '/ports',
    getPortsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ports/:id',
    getPortsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
