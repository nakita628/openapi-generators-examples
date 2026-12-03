import { Elysia, t } from 'elysia'
import {
  CalculateReachableRangePostDataParametersSchema,
  CalculateRoutePostDataParametersSchema,
} from '../../components/schemas'
import { RoutingModel } from './model'

export const routing = new Elysia()
  .model({
    CalculateReachableRangePostDataParameters: CalculateReachableRangePostDataParametersSchema,
    CalculateRoutePostDataParameters: CalculateRoutePostDataParametersSchema,
  })
  .get(
    '/routing/:versionNumber/calculateReachableRange/:origin/:contentType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        RoutingModel.getRoutingByVersionNumberCalculateReachableRangeByOriginByContentTypeParams,
      query:
        RoutingModel.getRoutingByVersionNumberCalculateReachableRangeByOriginByContentTypeQuery,
      response: {
        200: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        405: t.Void(),
        408: t.Void(),
        414: t.Void(),
        500: t.Void(),
        502: t.Void(),
        503: t.Void(),
        504: t.Void(),
        596: t.Void(),
      },
      detail: {
        tags: ['Routing'],
        summary: 'Reachable Range',
        description: 'Calculates a set of locations that can be reached from the origin point.',
        operationId: 'getRoutingByVersionNumberCalculateReachableRangeByOriginByContentType',
      },
    },
  )
  .post(
    '/routing/:versionNumber/calculateReachableRange/:origin/:contentType',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        RoutingModel.postRoutingByVersionNumberCalculateReachableRangeByOriginByContentTypeParams,
      query:
        RoutingModel.postRoutingByVersionNumberCalculateReachableRangeByOriginByContentTypeQuery,
      body: 'CalculateReachableRangePostDataParameters',
      response: {
        200: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        405: t.Void(),
        408: t.Void(),
        414: t.Void(),
        500: t.Void(),
        502: t.Void(),
        503: t.Void(),
        504: t.Void(),
        596: t.Void(),
      },
      detail: {
        tags: ['Routing'],
        summary: 'Reachable Range',
        description:
          'Calculates a set of locations that can be reached from the origin point. POST method handles additionally parameters: <em>supportingPoints</em>, <em>allowVignette</em>, <em>avoidVignette</em>, <em>avoidAreas</em>.',
        operationId: 'postRoutingByVersionNumberCalculateReachableRangeByOriginByContentType',
      },
    },
  )
  .get(
    '/routing/:versionNumber/calculateRoute/:locations/:contentType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RoutingModel.getRoutingByVersionNumberCalculateRouteByLocationsByContentTypeParams,
      query: RoutingModel.getRoutingByVersionNumberCalculateRouteByLocationsByContentTypeQuery,
      response: {
        200: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        405: t.Void(),
        408: t.Void(),
        414: t.Void(),
        500: t.Void(),
        502: t.Void(),
        503: t.Void(),
        504: t.Void(),
        596: t.Void(),
      },
      detail: {
        tags: ['Routing'],
        summary: 'Calculate Route',
        description: 'Calculates a route between an origin and a destination.',
        operationId: 'getRoutingByVersionNumberCalculateRouteByLocationsByContentType',
      },
    },
  )
  .post(
    '/routing/:versionNumber/calculateRoute/:locations/:contentType',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RoutingModel.postRoutingByVersionNumberCalculateRouteByLocationsByContentTypeParams,
      query: RoutingModel.postRoutingByVersionNumberCalculateRouteByLocationsByContentTypeQuery,
      body: 'CalculateRoutePostDataParameters',
      response: {
        200: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        405: t.Void(),
        408: t.Void(),
        414: t.Void(),
        500: t.Void(),
        502: t.Void(),
        503: t.Void(),
        504: t.Void(),
        596: t.Void(),
      },
      detail: {
        tags: ['Routing'],
        summary: 'Calculate Route',
        description:
          'Calculates a route between an origin and a destination. POST method handles additionally parameters: <em>supportingPoints</em>, <em>allowVignette</em>, <em>avoidVignette</em>, <em>avoidAreas</em>.',
        operationId: 'postRoutingByVersionNumberCalculateRouteByLocationsByContentType',
      },
    },
  )
