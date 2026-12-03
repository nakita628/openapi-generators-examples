import { Hono } from 'hono'
import {
  postPodcastsHandler,
  postPodcastsSubmitHandler,
  getPodcastsIdHandler,
  deletePodcastsIdHandler,
  getPodcastsIdAudienceHandler,
  getPodcastsIdRecommendationsHandler,
} from '../routes'

export const podcastsHandler = new Hono()
  .post(
    '/podcasts',
    postPodcastsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/podcasts/submit',
    postPodcastsSubmitHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/podcasts/:id',
    getPodcastsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/podcasts/:id',
    deletePodcastsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/podcasts/:id/audience',
    getPodcastsIdAudienceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/podcasts/:id/recommendations',
    getPodcastsIdRecommendationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
