import { Hono } from 'hono'
import { getCuratedPodcastsHandler, getCuratedPodcastsIdHandler } from '../routes'

export const curatedPodcastsHandler = new Hono()
  .get(
    '/curated_podcasts',
    getCuratedPodcastsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/curated_podcasts/:id',
    getCuratedPodcastsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
