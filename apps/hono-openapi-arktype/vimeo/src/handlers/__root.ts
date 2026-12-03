import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EndpointSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    summary: 'Get an API specification',
    description: 'This method returns a full specification for the Vimeo API.',
    operationId: 'get_endpoints',
    tags: ['API Information'],
    responses: {
      '200': {
        description: 'Standard request.',
        content: { 'application/vnd.vimeo.endpoint+json': { schema: resolver(EndpointSchema) } },
      },
    },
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
