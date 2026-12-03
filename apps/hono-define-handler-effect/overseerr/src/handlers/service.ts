import { Hono } from 'hono'
import {
  getServiceRadarrHandler,
  getServiceRadarrRadarrIdHandler,
  getServiceSonarrHandler,
  getServiceSonarrSonarrIdHandler,
  getServiceSonarrLookupTmdbIdHandler,
} from '../routes'

export const serviceHandler = new Hono()
  .get(
    '/service/radarr',
    getServiceRadarrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service/radarr/:radarrId',
    getServiceRadarrRadarrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service/sonarr',
    getServiceSonarrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service/sonarr/:sonarrId',
    getServiceSonarrSonarrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service/sonarr/lookup/:tmdbId',
    getServiceSonarrLookupTmdbIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
