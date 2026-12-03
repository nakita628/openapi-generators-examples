import { Hono } from 'hono'
import {
  getRatesHandler,
  postRatesHandler,
  getRatesRateGidHandler,
  putRatesRateGidHandler,
  deleteRatesRateGidHandler,
} from '../routes'

export const ratesHandler = new Hono()
  .get(
    '/rates',
    getRatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rates',
    postRatesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rates/:rate_gid',
    getRatesRateGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rates/:rate_gid',
    putRatesRateGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rates/:rate_gid',
    deleteRatesRateGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
