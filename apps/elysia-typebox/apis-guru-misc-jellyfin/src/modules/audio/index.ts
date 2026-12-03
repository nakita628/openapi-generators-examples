import { Elysia, t } from 'elysia'
import { AudioModel } from './model'

export const audio = new Elysia()
  .get('/Audio/:itemId/hls/:segmentId/stream.aac', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetHlsAudioSegmentLegacyAacParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['HlsSegment'],
      summary: 'Gets the specified audio segment for an audio item.',
      operationId: 'GetHlsAudioSegmentLegacyAac',
    },
  })
  .get('/Audio/:itemId/hls/:segmentId/stream.mp3', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetHlsAudioSegmentLegacyMp3Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['HlsSegment'],
      summary: 'Gets the specified audio segment for an audio item.',
      operationId: 'GetHlsAudioSegmentLegacyMp3',
    },
  })
  .get('/Audio/:itemId/main.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetVariantHlsAudioPlaylistParams,
    query: AudioModel.GetVariantHlsAudioPlaylistQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['DynamicHls'],
      summary: 'Gets an audio stream using HTTP live streaming.',
      operationId: 'GetVariantHlsAudioPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Audio/:itemId/master.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetMasterHlsAudioPlaylistParams,
    query: AudioModel.GetMasterHlsAudioPlaylistQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['DynamicHls'],
      summary: 'Gets an audio hls playlist stream.',
      operationId: 'GetMasterHlsAudioPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .head('/Audio/:itemId/master.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.HeadMasterHlsAudioPlaylistParams,
    query: AudioModel.HeadMasterHlsAudioPlaylistQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['DynamicHls'],
      summary: 'Gets an audio hls playlist stream.',
      operationId: 'HeadMasterHlsAudioPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Audio/:itemId/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetAudioStreamParams,
    query: AudioModel.GetAudioStreamQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Audio'], summary: 'Gets an audio stream.', operationId: 'GetAudioStream' },
  })
  .head('/Audio/:itemId/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.HeadAudioStreamParams,
    query: AudioModel.HeadAudioStreamQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Audio'], summary: 'Gets an audio stream.', operationId: 'HeadAudioStream' },
  })
  .get('/Audio/:itemId/stream.:container', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetAudioStreamByContainerParams,
    query: AudioModel.GetAudioStreamByContainerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'GetAudioStreamByContainer',
    },
  })
  .head('/Audio/:itemId/stream.:container', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.HeadAudioStreamByContainerParams,
    query: AudioModel.HeadAudioStreamByContainerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'HeadAudioStreamByContainer',
    },
  })
  .get('/Audio/:itemId/universal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetUniversalAudioStreamParams,
    query: AudioModel.GetUniversalAudioStreamQuery,
    response: { 200: t.Void(), 302: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UniversalAudio'],
      summary: 'Gets an audio stream.',
      operationId: 'GetUniversalAudioStream',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .head('/Audio/:itemId/universal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.HeadUniversalAudioStreamParams,
    query: AudioModel.HeadUniversalAudioStreamQuery,
    response: { 200: t.Void(), 302: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UniversalAudio'],
      summary: 'Gets an audio stream.',
      operationId: 'HeadUniversalAudioStream',
      security: [{ CustomAuthentication: [] }],
    },
  })
