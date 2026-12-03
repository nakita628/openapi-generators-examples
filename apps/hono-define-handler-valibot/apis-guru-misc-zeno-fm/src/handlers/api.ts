import { Hono } from 'hono'
import {
  getApiV2PodcastsCategoriesHandler,
  getApiV2PodcastsCountriesHandler,
  postApiV2PodcastsCreateHandler,
  getApiV2PodcastsLanguagesHandler,
  postApiV2PodcastsSearchHandler,
  getApiV2PodcastsPodcastKeyHandler,
  putApiV2PodcastsPodcastKeyHandler,
  deleteApiV2PodcastsPodcastKeyHandler,
  getApiV2PodcastsPodcastKeyEpisodesHandler,
  postApiV2PodcastsPodcastKeyEpisodesCreateHandler,
  getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler,
  putApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler,
  deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler,
  getApiV2StationsCountriesHandler,
  getApiV2StationsGenresHandler,
  getApiV2StationsLanguagesHandler,
  getApiV2StationsListHandler,
  postApiV2StationsSearchHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/podcasts/categories',
    getApiV2PodcastsCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/podcasts/countries',
    getApiV2PodcastsCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/podcasts/create',
    postApiV2PodcastsCreateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/podcasts/languages',
    getApiV2PodcastsLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/podcasts/search',
    postApiV2PodcastsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/podcasts/:podcastKey',
    getApiV2PodcastsPodcastKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/podcasts/:podcastKey',
    putApiV2PodcastsPodcastKeyHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/podcasts/:podcastKey',
    deleteApiV2PodcastsPodcastKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes',
    getApiV2PodcastsPodcastKeyEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/podcasts/:podcastKey/episodes/create',
    postApiV2PodcastsPodcastKeyEpisodesCreateHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    putApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/stations/countries',
    getApiV2StationsCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/stations/genres',
    getApiV2StationsGenresHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/stations/languages',
    getApiV2StationsLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/stations/list',
    getApiV2StationsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/stations/search',
    postApiV2StationsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
