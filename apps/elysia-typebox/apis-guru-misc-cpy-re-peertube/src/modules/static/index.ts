import { Elysia, t } from 'elysia'
import { StaticModel } from './model'

export const staticModule = new Elysia()
  .get('/static/streaming-playlists/hls/private/:filename', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StaticModel.getStaticStreamingPlaylistsHlsPrivateByFilenameParams,
    query: StaticModel.getStaticStreamingPlaylistsHlsPrivateByFilenameQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Static Video Files'],
      summary: 'Get private HLS video file',
      operationId: 'getStaticStreamingPlaylistsHlsPrivateByFilename',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/static/streaming-playlists/hls/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: StaticModel.getStaticStreamingPlaylistsHlsByFilenameParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Static Video Files'],
      summary: 'Get public HLS video file',
      operationId: 'getStaticStreamingPlaylistsHlsByFilename',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/static/webseed/private/:filename', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StaticModel.getStaticWebseedPrivateByFilenameParams,
    query: StaticModel.getStaticWebseedPrivateByFilenameQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Static Video Files'],
      summary: 'Get private WebTorrent video file',
      operationId: 'getStaticWebseedPrivateByFilename',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/static/webseed/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: StaticModel.getStaticWebseedByFilenameParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Static Video Files'],
      summary: 'Get public WebTorrent video file',
      operationId: 'getStaticWebseedByFilename',
    },
  })
