import { Hono } from 'hono'
import {
  getTracksHandler,
  postTracksHandler,
  getTracksTrackIdHandler,
  putTracksTrackIdHandler,
  deleteTracksTrackIdHandler,
  getTracksTrackIdCommentsHandler,
  postTracksTrackIdCommentsHandler,
  getTracksTrackIdFavoritersHandler,
  getTracksTrackIdRelatedHandler,
  getTracksTrackIdRepostersHandler,
  getTracksTrackIdStreamsHandler,
} from '../routes'

export const tracksHandler = new Hono()
  .get(
    '/tracks',
    getTracksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tracks',
    postTracksHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracks/:track_id',
    getTracksTrackIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tracks/:track_id',
    putTracksTrackIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tracks/:track_id',
    deleteTracksTrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracks/:track_id/comments',
    getTracksTrackIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tracks/:track_id/comments',
    postTracksTrackIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracks/:track_id/favoriters',
    getTracksTrackIdFavoritersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracks/:track_id/related',
    getTracksTrackIdRelatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracks/:track_id/reposters',
    getTracksTrackIdRepostersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracks/:track_id/streams',
    getTracksTrackIdStreamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
