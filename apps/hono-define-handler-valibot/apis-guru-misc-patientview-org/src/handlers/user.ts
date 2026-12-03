import { Hono } from 'hono'
import {
  getUserUserIdAvailableobservationheadingsHandler,
  getUserUserIdObservationsHandler,
  getUserUserIdObservationsCodeHandler,
  getUserUserIdObservationsCodePatiententeredHandler,
  getUserUserIdPatiententeredobservationheadingsHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user/:userId/availableobservationheadings',
    getUserUserIdAvailableobservationheadingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/observations',
    getUserUserIdObservationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/observations/:code',
    getUserUserIdObservationsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/observations/:code/patiententered',
    getUserUserIdObservationsCodePatiententeredHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userId/patiententeredobservationheadings',
    getUserUserIdPatiententeredobservationheadingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
