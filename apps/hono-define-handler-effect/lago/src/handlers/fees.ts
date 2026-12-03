import { Hono } from 'hono'
import {
  getFeesHandler,
  getFeesLagoIdHandler,
  putFeesLagoIdHandler,
  deleteFeesLagoIdHandler,
} from '../routes'

export const feesHandler = new Hono()
  .get(
    '/fees',
    getFeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fees/:lago_id',
    getFeesLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fees/:lago_id',
    putFeesLagoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fees/:lago_id',
    deleteFeesLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
