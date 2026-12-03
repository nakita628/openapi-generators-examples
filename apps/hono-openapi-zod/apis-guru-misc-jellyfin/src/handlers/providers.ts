import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  describeRoute({
    operationId: 'GetRemoteSubtitles',
    responses: {
      '200': {
        content: { 'text/*': { schema: resolver(z.file()) } },
        description: 'File returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Gets the remote subtitles.',
    tags: ['Subtitle'],
  }),
  validator('param', z.object({ id: z.string().meta({ description: 'The item id.' }) })),
  (c) => { throw new Error('Not implemented') },
)
