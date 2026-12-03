import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  describeRoute({
    operationId: 'GetRemoteSubtitles',
    responses: {
      '200': {
        content: { 'text/*': { schema: resolver(v.file()) } },
        description: 'File returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Gets the remote subtitles.',
    tags: ['Subtitle'],
  }),
  validator('param', v.object({ id: v.pipe(v.string(), v.description('The item id.')) })),
  (c) => { throw new Error('Not implemented') },
)
