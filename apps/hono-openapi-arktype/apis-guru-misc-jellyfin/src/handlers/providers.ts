import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  describeRoute({
    operationId: 'GetRemoteSubtitles',
    responses: {
      '200': {
        content: { 'text/*': { schema: resolver(type('File')) } },
        description: 'File returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Gets the remote subtitles.',
    tags: ['Subtitle'],
  }),
  validator('param', type({ id: type('string').describe('The item id.') })),
  (c) => { throw new Error('Not implemented') },
)
