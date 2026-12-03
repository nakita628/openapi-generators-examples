import { Hono } from 'hono'
import { getBgpDynamicNeighborsIdHandler, deleteBgpDynamicNeighborsIdHandler } from '../routes'

export const bgpDynamicNeighborsHandler = new Hono()
  .get(
    '/bgp-dynamic-neighbors/:id',
    getBgpDynamicNeighborsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bgp-dynamic-neighbors/:id',
    deleteBgpDynamicNeighborsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
