import { Hono } from 'hono'
import { getActionRequestSpotFleetHandler, postActionRequestSpotFleetHandler } from '../routes'

export const actionRequestSpotFleetHandler = new Hono()
  .get(
    '/#Action=RequestSpotFleet',
    getActionRequestSpotFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RequestSpotFleet',
    postActionRequestSpotFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
