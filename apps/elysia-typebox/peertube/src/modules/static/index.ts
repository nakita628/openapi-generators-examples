import { Elysia, t } from 'elysia'
import { StaticModel } from './model'

export const staticModule = new Elysia()
  .get('/static/web-videos/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: StaticModel.getStaticWebVideoFileParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Static Video Files'],
      summary: 'Get public Web Video file',
      description: '**PeerTube >= 6.0**',
      operationId: 'getStaticWebVideoFile',
    },
  })
  .get('/static/web-videos/private/:filename', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StaticModel.getStaticPrivateWebVideoFileParams,
    query: StaticModel.getStaticPrivateWebVideoFileQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Static Video Files'],
      summary: 'Get private Web Video file',
      description: '**PeerTube >= 6.0**',
      operationId: 'getStaticPrivateWebVideoFile',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/static/streaming-playlists/hls/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: StaticModel.getStaticHLSFileParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Static Video Files'],
      summary: 'Get public HLS video file',
      operationId: 'getStaticHLSFile',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/static/streaming-playlists/hls/private/:filename', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StaticModel.getStaticPrivateHLSFileParams,
    query: StaticModel.getStaticPrivateHLSFileQuery,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Static Video Files'],
      summary: 'Get private HLS video file',
      operationId: 'getStaticPrivateHLSFile',
      security: [{ OAuth2: [] }],
    },
  })
