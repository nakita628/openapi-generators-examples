import { Hono } from 'hono'
import {
  getLawCongressHandler,
  getLawCongressLawTypeHandler,
  getLawCongressLawTypeLawNumberHandler,
} from '../routes'

export const lawHandler = new Hono()
  .get(
    '/law/:congress',
    getLawCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/law/:congress/:lawType',
    getLawCongressLawTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/law/:congress/:lawType/:lawNumber',
    getLawCongressLawTypeLawNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
