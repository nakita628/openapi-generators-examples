import { Elysia, t } from 'elysia'
import { ProblemDetailsSchema } from '../../components/schemas'
import { PlaybackModel } from './model'

export const playback = new Elysia()
  .model({ ProblemDetails: ProblemDetailsSchema })
  .get('/Playback/BitrateTest', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlaybackModel.GetBitrateTestBytesQuery,
    response: { 200: t.Void(), 400: 'ProblemDetails', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['MediaInfo'],
      summary: 'Tests the network with a request with the size of the bitrate.',
      operationId: 'GetBitrateTestBytes',
      security: [{ CustomAuthentication: [] }],
    },
  })
