import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  describeRoute({
    operationId: 'GetRemoteSubtitles',
    responses: {
      '200': {
        content: {
          'text/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
        },
        description: 'File returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Gets the remote subtitles.',
    tags: ['Subtitle'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String.annotate({ description: 'The item id.' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
