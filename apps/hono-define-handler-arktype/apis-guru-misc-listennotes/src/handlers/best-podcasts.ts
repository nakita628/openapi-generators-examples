import { Hono } from 'hono'
import { getBestPodcastsHandler } from '../routes'

export const bestPodcastsHandler = new Hono().get(
  '/best_podcasts',
  getBestPodcastsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
