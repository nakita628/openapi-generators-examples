import { Hono } from 'hono'
import {
  getTruckDirectionsOutputFormatHandler,
  postTruckDirectionsOutputFormatHandler,
  getTruckDistanceOutputFormatHandler,
  postTruckDistanceOutputFormatHandler,
  getTruckDistanceBetweenPairsOutputFormatHandler,
  postTruckDistanceBetweenPairsOutputFormatHandler,
  getTruckOptimalDirectionsOutputFormatHandler,
  postTruckOptimalDirectionsOutputFormatHandler,
  getTruckOptimalRouteOutputFormatHandler,
  postTruckOptimalRouteOutputFormatHandler,
  getTruckRouteOutputFormatHandler,
  postTruckRouteOutputFormatHandler,
} from '../routes'

export const truckHandler = new Hono()
  .get(
    '/truck/directions.:outputFormat',
    getTruckDirectionsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/truck/directions.:outputFormat',
    postTruckDirectionsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/truck/distance.:outputFormat',
    getTruckDistanceOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/truck/distance.:outputFormat',
    postTruckDistanceOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/truck/distance/betweenPairs.:outputFormat',
    getTruckDistanceBetweenPairsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/truck/distance/betweenPairs.:outputFormat',
    postTruckDistanceBetweenPairsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/truck/optimalDirections.:outputFormat',
    getTruckOptimalDirectionsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/truck/optimalDirections.:outputFormat',
    postTruckOptimalDirectionsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/truck/optimalRoute.:outputFormat',
    getTruckOptimalRouteOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/truck/optimalRoute.:outputFormat',
    postTruckOptimalRouteOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/truck/route.:outputFormat',
    getTruckRouteOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/truck/route.:outputFormat',
    postTruckRouteOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
