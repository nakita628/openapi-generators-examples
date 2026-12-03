import { Hono } from 'hono'
import {
  getDecodeCarEpiVinSpecsHandler,
  getDecodeCarNeovinVinSpecsHandler,
  getDecodeCarVinSpecsHandler,
} from '../routes'

export const decodeHandler = new Hono()
  .get(
    '/decode/car/epi/:vin/specs',
    getDecodeCarEpiVinSpecsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/decode/car/neovin/:vin/specs',
    getDecodeCarNeovinVinSpecsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/decode/car/:vin/specs',
    getDecodeCarVinSpecsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
