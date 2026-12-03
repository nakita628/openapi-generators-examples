import { Elysia, t } from 'elysia'
import {
  PodcastSchema,
  PodcastEpisodeSchema,
  PodcastFiltersSchema,
  PodcastSearchParamsSchema,
  StationFiltersSchema,
  StationSearchParamsSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Podcast: PodcastSchema,
    PodcastEpisode: PodcastEpisodeSchema,
    PodcastFilters: PodcastFiltersSchema,
    PodcastSearchParams: PodcastSearchParamsSchema,
    StationFilters: StationFiltersSchema,
    StationSearchParams: StationSearchParamsSchema,
  })
  .get('/api/v2/podcasts/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description:
        'Get the list of Categories that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastCategories',
    },
  })
  .get('/api/v2/podcasts/countries', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description:
        'Get the list of Countries that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastCountries',
    },
  })
  .post('/api/v2/podcasts/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createPodcastBody,
    response: { 200: t.Void() },
    detail: { tags: ['API-v2'], description: 'Create podcast', operationId: 'createPodcast' },
  })
  .get('/api/v2/podcasts/languages', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description:
        'Get the list of Languages that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastLanguages',
    },
  })
  .post('/api/v2/podcasts/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PodcastSearchParams',
    response: { 200: t.Void() },
    detail: { tags: ['API-v2'], description: 'Search podcasts', operationId: 'searchPodcasts' },
  })
  .get('/api/v2/podcasts/:podcastKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPodcastParams,
    response: { 200: t.Void() },
    detail: { tags: ['API-v2'], description: 'Get podcast', operationId: 'getPodcast' },
  })
  .put('/api/v2/podcasts/:podcastKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePodcastParams,
    body: ApiModel.updatePodcastBody,
    response: { 200: t.Void() },
    detail: { tags: ['API-v2'], description: 'Update podcast', operationId: 'updatePodcast' },
  })
  .delete('/api/v2/podcasts/:podcastKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deletePodcastParams,
    response: { 200: t.Void() },
    detail: { tags: ['API-v2'], description: 'Delete podcast', operationId: 'deletePodcast' },
  })
  .get('/api/v2/podcasts/:podcastKey/episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPodcastEpisodesParams,
    query: ApiModel.getPodcastEpisodesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description: 'Get podcast episodes',
      operationId: 'getPodcastEpisodes',
    },
  })
  .post('/api/v2/podcasts/:podcastKey/episodes/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createPodcastEpisodeParams,
    body: ApiModel.createPodcastEpisodeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description: 'Create podcast episode',
      operationId: 'createPodcastEpisode',
    },
  })
  .get('/api/v2/podcasts/:podcastKey/episodes/:episodeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPodcastEpisodeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description: 'Get podcast episode',
      operationId: 'getPodcastEpisode',
    },
  })
  .put('/api/v2/podcasts/:podcastKey/episodes/:episodeKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePodcastEpisodeParams,
    body: ApiModel.updatePodcastEpisodeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description: 'Update podcast episode',
      operationId: 'updatePodcastEpisode',
    },
  })
  .delete('/api/v2/podcasts/:podcastKey/episodes/:episodeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deletePodcast_1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description: 'Delete podcast episode',
      operationId: 'deletePodcast_1',
    },
  })
  .get('/api/v2/stations/countries', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description:
        'Get the list of Countries that can be used to filter stations in the search stations request',
      operationId: 'getStationCountries',
    },
  })
  .get('/api/v2/stations/genres', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description:
        'Get the list of Genres that can be used to filter stations in the search stations request',
      operationId: 'getStationGenres',
    },
  })
  .get('/api/v2/stations/languages', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description:
        'Get the list of Languages that can be used to filter stations in the search stations request',
      operationId: 'getStationLanguages',
    },
  })
  .get('/api/v2/stations/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPartnerAggregatorStationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['API-v2'],
      description: 'List stations',
      operationId: 'getPartnerAggregatorStations',
    },
  })
  .post('/api/v2/stations/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StationSearchParams',
    response: { 200: t.Void() },
    detail: { tags: ['API-v2'], description: 'Search stations', operationId: 'searchStations' },
  })
