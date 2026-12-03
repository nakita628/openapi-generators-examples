import { Elysia, t } from 'elysia'
import { FontFileSchema } from '../../components/schemas'
import { FallbackfontModel } from './model'

export const fallbackfont = new Elysia()
  .model({ FontFile: FontFileSchema })
  .get('/FallbackFont/Fonts', () => { throw new Error('Not implemented') }, {
    response: {
      200: FallbackfontModel.GetFallbackFontListResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Subtitle'],
      summary: 'Gets a list of available fallback font files.',
      operationId: 'GetFallbackFontList',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/FallbackFont/Fonts/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: FallbackfontModel.GetFallbackFontParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Subtitle'],
      summary: 'Gets a fallback font file.',
      operationId: 'GetFallbackFont',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
