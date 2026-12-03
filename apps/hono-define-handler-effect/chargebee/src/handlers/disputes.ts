import { Hono } from 'hono'
import { getDisputesDisputeIdHandler, getDisputesHandler } from '../routes'

export const disputesHandler = new Hono()
  .get(
    '/disputes/:dispute-id',
    getDisputesDisputeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/disputes',
    getDisputesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
