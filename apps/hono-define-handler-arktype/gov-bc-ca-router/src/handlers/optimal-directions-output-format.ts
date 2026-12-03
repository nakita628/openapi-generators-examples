import { Hono } from 'hono'
import {
  getOptimalDirectionsOutputFormatHandler,
  postOptimalDirectionsOutputFormatHandler,
} from '../routes'

export const optimalDirectionsOutputFormatHandler = new Hono()
  .get(
    '/optimalDirections.:outputFormat',
    getOptimalDirectionsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/optimalDirections.:outputFormat',
    postOptimalDirectionsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
