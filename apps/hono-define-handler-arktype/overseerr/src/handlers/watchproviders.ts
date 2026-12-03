import { Hono } from 'hono'
import {
  getWatchprovidersRegionsHandler,
  getWatchprovidersMoviesHandler,
  getWatchprovidersTvHandler,
} from '../routes'

export const watchprovidersHandler = new Hono()
  .get(
    '/watchproviders/regions',
    getWatchprovidersRegionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/watchproviders/movies',
    getWatchprovidersMoviesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/watchproviders/tv',
    getWatchprovidersTvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
