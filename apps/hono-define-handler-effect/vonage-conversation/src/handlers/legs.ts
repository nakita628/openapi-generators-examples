import { Hono } from 'hono'
import { getLegsHandler, deleteLegsLegIdHandler } from '../routes'

export const legsHandler = new Hono()
  .get(
    '/legs',
    getLegsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/legs/:leg_id',
    deleteLegsLegIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
