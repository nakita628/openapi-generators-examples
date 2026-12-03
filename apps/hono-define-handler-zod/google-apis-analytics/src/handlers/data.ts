import { Hono } from 'hono'
import { getDataGaHandler, getDataMcfHandler, getDataRealtimeHandler } from '../routes'

export const dataHandler = new Hono()
  .get(
    '/data/ga',
    getDataGaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/mcf',
    getDataMcfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/realtime',
    getDataRealtimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
