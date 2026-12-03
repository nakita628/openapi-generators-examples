import { Hono } from 'hono'
import {
  getStaticStreamingPlaylistsHlsPrivateFilenameHandler,
  getStaticStreamingPlaylistsHlsFilenameHandler,
  getStaticWebseedPrivateFilenameHandler,
  getStaticWebseedFilenameHandler,
} from '../routes'

export const staticHandler = new Hono()
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    getStaticStreamingPlaylistsHlsPrivateFilenameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/static/streaming-playlists/hls/:filename',
    getStaticStreamingPlaylistsHlsFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/static/webseed/private/:filename',
    getStaticWebseedPrivateFilenameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/static/webseed/:filename',
    getStaticWebseedFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
