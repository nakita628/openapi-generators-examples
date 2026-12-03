import { Hono } from 'hono'
import {
  getRoutingVersionNumberCalculateReachableRangeOriginContentTypeHandler,
  postRoutingVersionNumberCalculateReachableRangeOriginContentTypeHandler,
  getRoutingVersionNumberCalculateRouteLocationsContentTypeHandler,
  postRoutingVersionNumberCalculateRouteLocationsContentTypeHandler,
} from '../routes'

export const routingHandler = new Hono()
  .get(
    '/routing/:versionNumber/calculateReachableRange/:origin/:contentType',
    getRoutingVersionNumberCalculateReachableRangeOriginContentTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/routing/:versionNumber/calculateReachableRange/:origin/:contentType',
    postRoutingVersionNumberCalculateReachableRangeOriginContentTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/routing/:versionNumber/calculateRoute/:locations/:contentType',
    getRoutingVersionNumberCalculateRouteLocationsContentTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/routing/:versionNumber/calculateRoute/:locations/:contentType',
    postRoutingVersionNumberCalculateRouteLocationsContentTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
