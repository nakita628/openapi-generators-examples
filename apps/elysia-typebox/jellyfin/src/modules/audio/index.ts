import { Elysia, t } from 'elysia'
import {
  LyricDtoSchema,
  LyricLineSchema,
  LyricLineCueSchema,
  LyricMetadataSchema,
  ProblemDetailsSchema,
  RemoteLyricInfoDtoSchema,
} from '../../components/schemas'
import { AudioModel } from './model'

export const audio = new Elysia()
  .model({
    LyricDto: LyricDtoSchema,
    LyricLine: LyricLineSchema,
    LyricLineCue: LyricLineCueSchema,
    LyricMetadata: LyricMetadataSchema,
    ProblemDetails: ProblemDetailsSchema,
    RemoteLyricInfoDto: RemoteLyricInfoDtoSchema,
  })
  .get('/Audio/:itemId/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetAudioStreamParams,
    query: AudioModel.GetAudioStreamQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: { tags: ['Audio'], summary: 'Gets an audio stream.', operationId: 'GetAudioStream' },
  })
  .head('/Audio/:itemId/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.HeadAudioStreamParams,
    query: AudioModel.HeadAudioStreamQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: { tags: ['Audio'], summary: 'Gets an audio stream.', operationId: 'HeadAudioStream' },
  })
  .get('/Audio/:itemId/stream.:container', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetAudioStreamByContainerParams,
    query: AudioModel.GetAudioStreamByContainerQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'GetAudioStreamByContainer',
    },
  })
  .head('/Audio/:itemId/stream.:container', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.HeadAudioStreamByContainerParams,
    query: AudioModel.HeadAudioStreamByContainerQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'HeadAudioStreamByContainer',
    },
  })
  .get('/Audio/:itemId/Lyrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetLyricsParams,
    response: {
      200: 'LyricDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Lyric'],
      summary: "Gets an item's lyrics.",
      operationId: 'GetLyrics',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Audio/:itemId/Lyrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.UploadLyricsParams,
    query: AudioModel.UploadLyricsQuery,
    response: {
      200: 'LyricDto',
      400: 'ProblemDetails',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Lyric'],
      summary: 'Upload an external lyric file.',
      operationId: 'UploadLyrics',
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    },
  })
  .delete('/Audio/:itemId/Lyrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudioModel.DeleteLyricsParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Lyric'],
      summary: 'Deletes an external lyric file.',
      operationId: 'DeleteLyrics',
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/Audio/:itemId/RemoteSearch/Lyrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudioModel.SearchRemoteLyricsParams,
    response: {
      200: AudioModel.SearchRemoteLyricsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Lyric'],
      summary: 'Search remote lyrics.',
      operationId: 'SearchRemoteLyrics',
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    },
  })
  .post('/Audio/:itemId/RemoteSearch/Lyrics/:lyricId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudioModel.DownloadRemoteLyricsParams,
    response: {
      200: 'LyricDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Lyric'],
      summary: 'Downloads a remote lyric.',
      operationId: 'DownloadRemoteLyrics',
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/Audio/:itemId/universal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.GetUniversalAudioStreamParams,
    query: AudioModel.GetUniversalAudioStreamQuery,
    response: {
      200: t.Void(),
      302: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'GetUniversalAudioStream',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .head('/Audio/:itemId/universal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AudioModel.HeadUniversalAudioStreamParams,
    query: AudioModel.HeadUniversalAudioStreamQuery,
    response: {
      200: t.Void(),
      302: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'HeadUniversalAudioStream',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
