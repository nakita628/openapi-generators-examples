import { Hono } from 'hono'
import {
  getStaticWebVideosFilenameHandler,
  getStaticWebVideosPrivateFilenameHandler,
  getStaticStreamingPlaylistsHlsFilenameHandler,
  getStaticStreamingPlaylistsHlsPrivateFilenameHandler,
} from '../routes'

export const staticHandler = new Hono()
  .get(
    '/static/web-videos/:filename',
    getStaticWebVideosFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/static/web-videos/private/:filename',
    getStaticWebVideosPrivateFilenameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/static/streaming-playlists/hls/:filename',
    getStaticStreamingPlaylistsHlsFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    getStaticStreamingPlaylistsHlsPrivateFilenameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
