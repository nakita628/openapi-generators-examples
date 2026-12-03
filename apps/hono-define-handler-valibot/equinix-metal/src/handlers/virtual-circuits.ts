import { Hono } from 'hono'
import {
  getVirtualCircuitsIdEventsHandler,
  getVirtualCircuitsIdHandler,
  putVirtualCircuitsIdHandler,
  deleteVirtualCircuitsIdHandler,
} from '../routes'

export const virtualCircuitsHandler = new Hono()
  .get(
    '/virtual-circuits/:id/events',
    getVirtualCircuitsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtual-circuits/:id',
    getVirtualCircuitsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtual-circuits/:id',
    putVirtualCircuitsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtual-circuits/:id',
    deleteVirtualCircuitsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
