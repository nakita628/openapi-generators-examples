import { Hono } from 'hono'
import {
  getSourcesHandler,
  getSourcesIdHandler,
  patchSourcesIdIncrementalRefreshHandler,
  patchSourcesIdRefreshHandler,
  getSourcesIdServiceInstancesHandler,
  getSourcesIdServiceInventoriesHandler,
  getSourcesIdServiceOfferingNodesHandler,
  getSourcesIdServiceOfferingsHandler,
  getSourcesIdServicePlansHandler,
  getSourcesIdTasksHandler,
} from '../routes'

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    getSourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:id',
    getSourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/:id/incremental_refresh',
    patchSourcesIdIncrementalRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/:id/refresh',
    patchSourcesIdRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:id/service_instances',
    getSourcesIdServiceInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:id/service_inventories',
    getSourcesIdServiceInventoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:id/service_offering_nodes',
    getSourcesIdServiceOfferingNodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:id/service_offerings',
    getSourcesIdServiceOfferingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:id/service_plans',
    getSourcesIdServicePlansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:id/tasks',
    getSourcesIdTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
