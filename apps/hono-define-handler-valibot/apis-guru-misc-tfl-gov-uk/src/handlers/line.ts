import { Hono } from 'hono'
import {
  getLineMetaDisruptionCategoriesHandler,
  getLineMetaModesHandler,
  getLineMetaServiceTypesHandler,
  getLineMetaSeverityHandler,
  getLineModeModesHandler,
  getLineModeModesDisruptionHandler,
  getLineModeModesRouteHandler,
  getLineModeModesStatusHandler,
  getLineRouteHandler,
  getLineSearchQueryHandler,
  getLineStatusSeverityHandler,
  getLineIdsHandler,
  getLineIdsArrivalsStopPointIdHandler,
  getLineIdsDisruptionHandler,
  getLineIdsRouteHandler,
  getLineIdsStatusHandler,
  getLineIdsStatusStartDateToEndDateHandler,
  getLineIdRouteSequenceDirectionHandler,
  getLineIdStopPointsHandler,
  getLineIdTimetableFromStopPointIdHandler,
  getLineIdTimetableFromStopPointIdToToStopPointIdHandler,
} from '../routes'

export const lineHandler = new Hono()
  .get(
    '/Line/Meta/DisruptionCategories',
    getLineMetaDisruptionCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Meta/Modes',
    getLineMetaModesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Meta/ServiceTypes',
    getLineMetaServiceTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Meta/Severity',
    getLineMetaSeverityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Mode/:modes',
    getLineModeModesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Mode/:modes/Disruption',
    getLineModeModesDisruptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Mode/:modes/Route',
    getLineModeModesRouteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Mode/:modes/Status',
    getLineModeModesStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Route',
    getLineRouteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Search/:query',
    getLineSearchQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/Status/:severity',
    getLineStatusSeverityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:ids',
    getLineIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:ids/Arrivals/:stopPointId',
    getLineIdsArrivalsStopPointIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:ids/Disruption',
    getLineIdsDisruptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:ids/Route',
    getLineIdsRouteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:ids/Status',
    getLineIdsStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:ids/Status/:StartDate/to/:EndDate',
    getLineIdsStatusStartDateToEndDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:id/Route/Sequence/:direction',
    getLineIdRouteSequenceDirectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:id/StopPoints',
    getLineIdStopPointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:id/Timetable/:fromStopPointId',
    getLineIdTimetableFromStopPointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Line/:id/Timetable/:fromStopPointId/to/:toStopPointId',
    getLineIdTimetableFromStopPointIdToToStopPointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
