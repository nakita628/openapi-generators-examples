import { Hono } from 'hono'
import {
  getHearingHandler,
  getHearingCongressHandler,
  getHearingCongressChamberHandler,
  getHearingCongressChamberJacketNumberHandler,
} from '../routes'

export const hearingHandler = new Hono()
  .get(
    '/hearing',
    getHearingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hearing/:congress',
    getHearingCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hearing/:congress/:chamber',
    getHearingCongressChamberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hearing/:congress/:chamber/:jacketNumber',
    getHearingCongressChamberJacketNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
