import { Elysia, t } from 'elysia'
import { ProvidersModel } from './model'

export const providers = new Elysia().get(
  '/Providers/Subtitles/Subtitles/:id',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: ProvidersModel.GetRemoteSubtitlesParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Subtitle'],
      summary: 'Gets the remote subtitles.',
      operationId: 'GetRemoteSubtitles',
      security: [{ CustomAuthentication: [] }],
    },
  },
)
