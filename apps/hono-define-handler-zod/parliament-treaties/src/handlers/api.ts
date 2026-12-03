import { Hono } from 'hono'
import {
  getApiBusinessItemIdHandler,
  getApiGovernmentOrganisationHandler,
  getApiSeriesMembershipHandler,
  getApiTreatyHandler,
  getApiTreatyIdHandler,
  getApiTreatyIdBusinessItemsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/BusinessItem/:id',
    getApiBusinessItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/GovernmentOrganisation',
    getApiGovernmentOrganisationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/SeriesMembership',
    getApiSeriesMembershipHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Treaty',
    getApiTreatyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Treaty/:id',
    getApiTreatyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Treaty/:id/BusinessItems',
    getApiTreatyIdBusinessItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
