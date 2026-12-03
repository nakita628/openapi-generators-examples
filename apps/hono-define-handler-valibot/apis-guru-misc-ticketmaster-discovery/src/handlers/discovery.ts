import { Hono } from 'hono'
import {
  getDiscoveryV2AttractionsHandler,
  getDiscoveryV2AttractionsIdHandler,
  getDiscoveryV2ClassificationsHandler,
  getDiscoveryV2ClassificationsGenresIdHandler,
  getDiscoveryV2ClassificationsSegmentsIdHandler,
  getDiscoveryV2ClassificationsSubgenresIdHandler,
  getDiscoveryV2ClassificationsIdHandler,
  getDiscoveryV2EventsHandler,
  getDiscoveryV2EventsIdHandler,
  getDiscoveryV2EventsIdImagesHandler,
  getDiscoveryV2SuggestHandler,
  getDiscoveryV2VenuesHandler,
  getDiscoveryV2VenuesIdHandler,
} from '../routes'

export const discoveryHandler = new Hono()
  .get(
    '/discovery/v2/attractions',
    getDiscoveryV2AttractionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/attractions/:id',
    getDiscoveryV2AttractionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/classifications',
    getDiscoveryV2ClassificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/classifications/genres/:id',
    getDiscoveryV2ClassificationsGenresIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/classifications/segments/:id',
    getDiscoveryV2ClassificationsSegmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/classifications/subgenres/:id',
    getDiscoveryV2ClassificationsSubgenresIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/classifications/:id',
    getDiscoveryV2ClassificationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/events',
    getDiscoveryV2EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/events/:id',
    getDiscoveryV2EventsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/events/:id/images',
    getDiscoveryV2EventsIdImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/suggest',
    getDiscoveryV2SuggestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/venues',
    getDiscoveryV2VenuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discovery/v2/venues/:id',
    getDiscoveryV2VenuesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
