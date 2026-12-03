import { Hono } from 'hono'
import {
  getStrainsAllHandler,
  getStrainsChrStartStopMapKeyHandler,
  getStrainsRgdIdHandler,
} from '../routes'

export const strainsHandler = new Hono()
  .get(
    '/strains/all',
    getStrainsAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/strains/:chr/:start/:stop/:mapKey',
    getStrainsChrStartStopMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/strains/:rgdId',
    getStrainsRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
