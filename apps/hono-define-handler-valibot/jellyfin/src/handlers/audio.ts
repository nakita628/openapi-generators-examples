import { Hono } from 'hono'
import {
  getAudioItemIdStreamHandler,
  headAudioItemIdStreamHandler,
  getAudioItemIdStreamContainerHandler,
  headAudioItemIdStreamContainerHandler,
  getAudioItemIdLyricsHandler,
  postAudioItemIdLyricsHandler,
  deleteAudioItemIdLyricsHandler,
  getAudioItemIdRemoteSearchLyricsHandler,
  postAudioItemIdRemoteSearchLyricsLyricIdHandler,
  getAudioItemIdUniversalHandler,
  headAudioItemIdUniversalHandler,
} from '../routes'

export const audioHandler = new Hono()
  .get(
    '/Audio/:itemId/stream',
    getAudioItemIdStreamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Audio/:itemId/stream',
    headAudioItemIdStreamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Audio/:itemId/stream.:container',
    getAudioItemIdStreamContainerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Audio/:itemId/stream.:container',
    headAudioItemIdStreamContainerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Audio/:itemId/Lyrics',
    getAudioItemIdLyricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Audio/:itemId/Lyrics',
    postAudioItemIdLyricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Audio/:itemId/Lyrics',
    deleteAudioItemIdLyricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Audio/:itemId/RemoteSearch/Lyrics',
    getAudioItemIdRemoteSearchLyricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Audio/:itemId/RemoteSearch/Lyrics/:lyricId',
    postAudioItemIdRemoteSearchLyricsLyricIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Audio/:itemId/universal',
    getAudioItemIdUniversalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Audio/:itemId/universal',
    headAudioItemIdUniversalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
