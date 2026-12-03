import { Hono } from 'hono'
import { deletePeeringsPeeringIdHandler, getPeeringsHandler } from '../routes'

export const peeringsHandler = new Hono()
  .delete(
    '/peerings/:peeringId',
    deletePeeringsPeeringIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/peerings',
    getPeeringsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
