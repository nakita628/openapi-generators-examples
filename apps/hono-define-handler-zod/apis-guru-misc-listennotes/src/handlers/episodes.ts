import { Hono } from 'hono'
import {
  postEpisodesHandler,
  getEpisodesIdHandler,
  getEpisodesIdRecommendationsHandler,
} from '../routes'

export const episodesHandler = new Hono()
  .post(
    '/episodes',
    postEpisodesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:id',
    getEpisodesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:id/recommendations',
    getEpisodesIdRecommendationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
