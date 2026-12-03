import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EndpointSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'get_endpoints',
    responses: {
      '200': {
        content: { 'application/vnd.vimeo.endpoint+json': { schema: resolver(EndpointSchema) } },
        description: 'Standard request.',
      },
    },
    summary: 'Get an API specification',
    tags: ['API Information'],
  }),
  validator(
    'query',
    type({
      'openapi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
