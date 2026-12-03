import { Hono } from 'hono'
import {
  postScrobbleEpisodesHandler,
  putScrobbleEpisodesEpisodeIdHandler,
  postScrobbleShowsHandler,
  getScrobbleShowsShowIdHandler,
} from '../routes'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/episodes',
    postScrobbleEpisodesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scrobble/episodes/:episode_id',
    putScrobbleEpisodesEpisodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scrobble/shows',
    postScrobbleShowsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scrobble/shows/:show_id',
    getScrobbleShowsShowIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
