import { Hono } from 'hono'
import {
  getSimCompareHandler,
  postSimCompareHandler,
  getSimScoreHandler,
  postSimScoreHandler,
  getSimSearchHandler,
} from '../routes'

export const simHandler = new Hono()
  .get(
    '/sim/compare',
    getSimCompareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim/compare',
    postSimCompareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim/score',
    getSimScoreHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim/score',
    postSimScoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim/search',
    getSimSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
