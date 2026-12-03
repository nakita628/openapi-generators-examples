import { Hono } from 'hono'
import {
  getAlternativeEaseeLastSessionsHandler,
  getAlternativeOcppLastSessionsHandler,
  getAlternativeOpenmeterActivitiesHandler,
  getAlternativeOpenmeterMetersHandler,
  getAlternativeOpenmeterReadingsHandler,
} from '../routes'

export const alternativeHandler = new Hono()
  .get(
    '/alternative/easee/lastSessions',
    getAlternativeEaseeLastSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alternative/ocpp/lastSessions',
    getAlternativeOcppLastSessionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alternative/openmeter/activities',
    getAlternativeOpenmeterActivitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alternative/openmeter/meters',
    getAlternativeOpenmeterMetersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alternative/openmeter/readings',
    getAlternativeOpenmeterReadingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
