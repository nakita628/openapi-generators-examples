import { Hono } from 'hono'
import {
  getAudioItemIdHlsSegmentIdStreamAacHandler,
  getAudioItemIdHlsSegmentIdStreamMp3Handler,
  getAudioItemIdHls1PlaylistIdSegmentIdContainerHandler,
  getAudioItemIdMainM3u8Handler,
  getAudioItemIdMasterM3u8Handler,
  headAudioItemIdMasterM3u8Handler,
  getAudioItemIdStreamHandler,
  headAudioItemIdStreamHandler,
  getAudioItemIdStreamContainerHandler,
  headAudioItemIdStreamContainerHandler,
  getAudioItemIdUniversalHandler,
  headAudioItemIdUniversalHandler,
} from '../routes'

export const audioHandler = new Hono()
  .get(
    '/Audio/:itemId/hls/:segmentId/stream.aac',
    getAudioItemIdHlsSegmentIdStreamAacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Audio/:itemId/hls/:segmentId/stream.mp3',
    getAudioItemIdHlsSegmentIdStreamMp3Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Audio/:itemId/hls1/:playlistId/:segmentId.:container',
    getAudioItemIdHls1PlaylistIdSegmentIdContainerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Audio/:itemId/main.m3u8',
    getAudioItemIdMainM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Audio/:itemId/master.m3u8',
    getAudioItemIdMasterM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Audio/:itemId/master.m3u8',
    headAudioItemIdMasterM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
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
    '/Audio/:itemId/universal',
    getAudioItemIdUniversalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Audio/:itemId/universal',
    headAudioItemIdUniversalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
