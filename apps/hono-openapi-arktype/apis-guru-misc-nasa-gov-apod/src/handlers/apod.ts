import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const apodHandler = new Hono().get(
  '/apod',
  describeRoute({
    description: 'Returns the picture of the day',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('unknown[]')) } },
        description: 'successful operation',
      },
      '400': { description: 'Date must be between Jun 16, 1995 and Mar 28, 2019.' },
    },
    security: [{ api_key: [] }],
    summary: 'Returns images',
    tags: ['request tag'],
  }),
  validator(
    'query',
    type({
      'date?': 'string',
      'hd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
