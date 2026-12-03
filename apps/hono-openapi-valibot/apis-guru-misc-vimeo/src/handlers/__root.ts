import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        openapi: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: ['true'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
