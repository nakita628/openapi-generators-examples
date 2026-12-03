import { Elysia } from 'elysia'
import {
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
} from '../../components/schemas'
import { ServiceModel } from './model'

export const service = new Elysia()
  .model({
    RadarrSettings: RadarrSettingsSchema,
    ServiceProfile: ServiceProfileSchema,
    SonarrSeries: SonarrSeriesSchema,
    SonarrSettings: SonarrSettingsSchema,
  })
  .get('/service/radarr', () => { throw new Error('Not implemented') }, {
    response: { 200: ServiceModel.getServiceRadarrResponse200 },
    detail: {
      tags: ['service'],
      summary: 'Get non-sensitive Radarr server list',
      description: 'Returns a list of Radarr server IDs and names in a JSON object.',
      operationId: 'getServiceRadarr',
    },
  })
  .get('/service/radarr/:radarrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceModel.getServiceRadarrByRadarrIdParams,
    response: { 200: ServiceModel.getServiceRadarrByRadarrIdResponse200 },
    detail: {
      tags: ['service'],
      summary: 'Get Radarr server quality profiles and root folders',
      description:
        "Returns a Radarr server's quality profile and root folder details in a JSON object.",
      operationId: 'getServiceRadarrByRadarrId',
    },
  })
  .get('/service/sonarr', () => { throw new Error('Not implemented') }, {
    response: { 200: ServiceModel.getServiceSonarrResponse200 },
    detail: {
      tags: ['service'],
      summary: 'Get non-sensitive Sonarr server list',
      description: 'Returns a list of Sonarr server IDs and names in a JSON object.',
      operationId: 'getServiceSonarr',
    },
  })
  .get('/service/sonarr/:sonarrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceModel.getServiceSonarrBySonarrIdParams,
    response: { 200: ServiceModel.getServiceSonarrBySonarrIdResponse200 },
    detail: {
      tags: ['service'],
      summary: 'Get Sonarr server quality profiles and root folders',
      description:
        "Returns a Sonarr server's quality profile and root folder details in a JSON object.",
      operationId: 'getServiceSonarrBySonarrId',
    },
  })
  .get('/service/sonarr/lookup/:tmdbId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceModel.getServiceSonarrLookupByTmdbIdParams,
    response: { 200: ServiceModel.getServiceSonarrLookupByTmdbIdResponse200 },
    detail: {
      tags: ['service'],
      summary: 'Get series from Sonarr',
      description: 'Returns a list of series returned by searching for the name in Sonarr.',
      operationId: 'getServiceSonarrLookupByTmdbId',
    },
  })
