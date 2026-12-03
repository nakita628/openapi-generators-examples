import { Elysia } from 'elysia'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../../components/schemas'
import { WatchprovidersModel } from './model'

export const watchproviders = new Elysia()
  .model({
    WatchProviderDetails: WatchProviderDetailsSchema,
    WatchProviderRegion: WatchProviderRegionSchema,
  })
  .get('/watchproviders/regions', () => { throw new Error('Not implemented') }, {
    response: { 200: WatchprovidersModel.getWatchprovidersRegionsResponse200 },
    detail: {
      tags: ['other'],
      summary: 'Get watch provider regions',
      description: 'Returns a list of all available watch provider regions.\n',
      operationId: 'getWatchprovidersRegions',
    },
  })
  .get('/watchproviders/movies', ({ query }) => { throw new Error('Not implemented') }, {
    query: WatchprovidersModel.getWatchprovidersMoviesQuery,
    response: { 200: WatchprovidersModel.getWatchprovidersMoviesResponse200 },
    detail: {
      tags: ['other'],
      summary: 'Get watch provider movies',
      description: 'Returns a list of all available watch providers for movies.\n',
      operationId: 'getWatchprovidersMovies',
    },
  })
  .get('/watchproviders/tv', ({ query }) => { throw new Error('Not implemented') }, {
    query: WatchprovidersModel.getWatchprovidersTvQuery,
    response: { 200: WatchprovidersModel.getWatchprovidersTvResponse200 },
    detail: {
      tags: ['other'],
      summary: 'Get watch provider series',
      description: 'Returns a list of all available watch providers for series.\n',
      operationId: 'getWatchprovidersTv',
    },
  })
