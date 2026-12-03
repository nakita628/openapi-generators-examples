import { Hono } from 'hono'
import {
  getDistanceBetweenPairsOutputFormatHandler,
  postDistanceBetweenPairsOutputFormatHandler,
} from '../routes'

export const distanceHandler = new Hono()
  .get(
    '/distance/betweenPairs.:outputFormat',
    getDistanceBetweenPairsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/distance/betweenPairs.:outputFormat',
    postDistanceBetweenPairsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
