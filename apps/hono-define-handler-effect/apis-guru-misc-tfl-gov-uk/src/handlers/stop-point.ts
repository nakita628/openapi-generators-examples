import { Hono } from 'hono'
import {
  getStopPointHandler,
  getStopPointMetaCategoriesHandler,
  getStopPointMetaModesHandler,
  getStopPointMetaStopTypesHandler,
  getStopPointModeModesHandler,
  getStopPointModeModesDisruptionHandler,
  getStopPointSearchHandler,
  getStopPointSearchQueryHandler,
  getStopPointServiceTypesHandler,
  getStopPointSmsIdHandler,
  getStopPointTypeTypesHandler,
  getStopPointTypeTypesPagePageHandler,
  getStopPointIdsHandler,
  getStopPointIdsDisruptionHandler,
  getStopPointIdArrivalDeparturesHandler,
  getStopPointIdArrivalsHandler,
  getStopPointIdCanReachOnLineLineIdHandler,
  getStopPointIdCrowdingLineHandler,
  getStopPointIdDirectionToToStopPointIdHandler,
  getStopPointIdRouteHandler,
  getStopPointIdPlaceTypesHandler,
  getStopPointStopPointIdCarParksHandler,
  getStopPointStopPointIdTaxiRanksHandler,
} from '../routes'

export const stopPointHandler = new Hono()
  .get(
    '/StopPoint',
    getStopPointHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Meta/Categories',
    getStopPointMetaCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Meta/Modes',
    getStopPointMetaModesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Meta/StopTypes',
    getStopPointMetaStopTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Mode/:modes',
    getStopPointModeModesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Mode/:modes/Disruption',
    getStopPointModeModesDisruptionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Search',
    getStopPointSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Search/:query',
    getStopPointSearchQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/ServiceTypes',
    getStopPointServiceTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Sms/:id',
    getStopPointSmsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Type/:types',
    getStopPointTypeTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/Type/:types/page/:page',
    getStopPointTypeTypesPagePageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:ids',
    getStopPointIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:ids/Disruption',
    getStopPointIdsDisruptionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:id/ArrivalDepartures',
    getStopPointIdArrivalDeparturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:id/Arrivals',
    getStopPointIdArrivalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:id/CanReachOnLine/:lineId',
    getStopPointIdCanReachOnLineLineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:id/Crowding/:line',
    getStopPointIdCrowdingLineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:id/DirectionTo/:toStopPointId',
    getStopPointIdDirectionToToStopPointIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:id/Route',
    getStopPointIdRouteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:id/placeTypes',
    getStopPointIdPlaceTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:stopPointId/CarParks',
    getStopPointStopPointIdCarParksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StopPoint/:stopPointId/TaxiRanks',
    getStopPointStopPointIdTaxiRanksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
