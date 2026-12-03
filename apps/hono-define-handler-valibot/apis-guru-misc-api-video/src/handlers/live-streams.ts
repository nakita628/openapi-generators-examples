import { Hono } from 'hono'
import {
  getLiveStreamsHandler,
  postLiveStreamsHandler,
  getLiveStreamsLiveStreamIdHandler,
  deleteLiveStreamsLiveStreamIdHandler,
  patchLiveStreamsLiveStreamIdHandler,
  postLiveStreamsLiveStreamIdThumbnailHandler,
  deleteLiveStreamsLiveStreamIdThumbnailHandler,
} from '../routes'

export const liveStreamsHandler = new Hono()
  .get(
    '/live-streams',
    getLiveStreamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/live-streams',
    postLiveStreamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/live-streams/:liveStreamId',
    getLiveStreamsLiveStreamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/live-streams/:liveStreamId',
    deleteLiveStreamsLiveStreamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/live-streams/:liveStreamId',
    patchLiveStreamsLiveStreamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/live-streams/:liveStreamId/thumbnail',
    postLiveStreamsLiveStreamIdThumbnailHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/live-streams/:liveStreamId/thumbnail',
    deleteLiveStreamsLiveStreamIdThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
