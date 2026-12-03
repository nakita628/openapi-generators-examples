import { Hono } from 'hono'
import {
  getSearchCitiesHandler,
  getSearchExploreHandler,
  postSearchLargeAssetsHandler,
  postSearchMetadataHandler,
  getSearchPersonHandler,
  getSearchPlacesHandler,
  postSearchRandomHandler,
  postSearchSmartHandler,
  postSearchStatisticsHandler,
  getSearchSuggestionsHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/cities',
    getSearchCitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/explore',
    getSearchExploreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/large-assets',
    postSearchLargeAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/metadata',
    postSearchMetadataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/person',
    getSearchPersonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/places',
    getSearchPlacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/random',
    postSearchRandomHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/smart',
    postSearchSmartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/statistics',
    postSearchStatisticsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/suggestions',
    getSearchSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
