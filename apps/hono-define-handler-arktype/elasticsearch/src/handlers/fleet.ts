import { Hono } from 'hono'
import { getFleetFleetMsearchHandler, postFleetFleetMsearchHandler } from '../routes'

export const fleetHandler = new Hono()
  .get(
    '/_fleet/_fleet_msearch',
    getFleetFleetMsearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_fleet/_fleet_msearch',
    postFleetFleetMsearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
