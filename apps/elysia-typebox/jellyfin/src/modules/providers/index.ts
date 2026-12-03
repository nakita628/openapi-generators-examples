import { Elysia, t } from 'elysia'
import {
  LyricDtoSchema,
  LyricLineSchema,
  LyricLineCueSchema,
  LyricMetadataSchema,
  ProblemDetailsSchema,
} from '../../components/schemas'
import { ProvidersModel } from './model'

export const providers = new Elysia()
  .model({
    LyricDto: LyricDtoSchema,
    LyricLine: LyricLineSchema,
    LyricLineCue: LyricLineCueSchema,
    LyricMetadata: LyricMetadataSchema,
    ProblemDetails: ProblemDetailsSchema,
  })
  .get('/Providers/Lyrics/:lyricId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetRemoteLyricsParams,
    response: {
      200: 'LyricDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Lyric'],
      summary: 'Gets the remote lyrics.',
      operationId: 'GetRemoteLyrics',
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/Providers/Subtitles/Subtitles/:subtitleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetRemoteSubtitlesParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Subtitle'],
      summary: 'Gets the remote subtitles.',
      operationId: 'GetRemoteSubtitles',
      security: [{ CustomAuthentication: ['SubtitleManagement', 'DefaultAuthorization'] }],
    },
  })
