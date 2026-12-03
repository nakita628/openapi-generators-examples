import { Hono } from 'hono'
import {
  getRidesIdHandler,
  getRidesIdCancelHandler,
  getRidesIdCancelFeesHandler,
  getRidesIdEstimateHandler,
  postRidesIdReserveHandler,
} from '../routes'

export const ridesHandler = new Hono()
  .get(
    '/rides/:id',
    getRidesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rides/:id/cancel',
    getRidesIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rides/:id/cancel_fees',
    getRidesIdCancelFeesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rides/:id/estimate',
    getRidesIdEstimateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rides/:id/reserve',
    postRidesIdReserveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
