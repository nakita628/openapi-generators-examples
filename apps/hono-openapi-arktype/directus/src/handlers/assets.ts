import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { NotFoundErrorResponse } from '../components'

export const assetsHandler = new Hono().get(
  '/assets/:id',
  describeRoute({
    tags: ['Assets'],
    operationId: 'getAsset',
    summary: 'Get an Asset',
    description: 'Image typed files can be dynamically resized and transformed to fit any need.',
    responses: {
      '200': {
        description: 'Successful request',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
      '404': NotFoundErrorResponse,
    },
  }),
  validator('param', type({ id: 'string' })),
  validator(
    'query',
    type({
      'key?': 'string',
      'transforms?': 'string',
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
