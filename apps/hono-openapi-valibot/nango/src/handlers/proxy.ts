import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy GET request',
      description: 'Make a GET request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', v.object({ anyPath: v.string() })),
    validator('query', v.object({ $ANY_QUERY_PARAMS: v.string() })),
    validator(
      'header',
      v.object({
        'connection-id': v.string(),
        'provider-config-key': v.string(),
        retries: v.optional(v.string()),
        'retry-on': v.optional(v.string()),
        'base-url-override': v.optional(v.string()),
        decompress: v.optional(v.string()),
        'nango-proxy-$any_header': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy PUT request',
      description: 'Make a PUT request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', v.object({ anyPath: v.string() })),
    validator(
      'header',
      v.object({
        'connection-id': v.string(),
        'provider-config-key': v.string(),
        retries: v.optional(v.string()),
        'base-url-override': v.optional(v.string()),
        decompress: v.optional(v.string()),
        'nango-proxy-$any_header': v.optional(v.string()),
      }),
    ),
    validator('json', v.partial(v.object({ $ANY_BODY_PARAMS: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy POST request',
      description: 'Make a POST request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', v.object({ anyPath: v.string() })),
    validator(
      'header',
      v.object({
        'connection-id': v.string(),
        'provider-config-key': v.string(),
        retries: v.optional(v.string()),
        'base-url-override': v.optional(v.string()),
        decompress: v.optional(v.string()),
        'nango-proxy-$any_header': v.optional(v.string()),
      }),
    ),
    validator('json', v.partial(v.object({ $ANY_BODY_PARAMS: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy DELETE request',
      description: 'Make a DELETE request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', v.object({ anyPath: v.string() })),
    validator('query', v.object({ $ANY_QUERY_PARAMS: v.string() })),
    validator(
      'header',
      v.object({
        'connection-id': v.string(),
        'provider-config-key': v.string(),
        retries: v.optional(v.string()),
        'base-url-override': v.optional(v.string()),
        decompress: v.optional(v.string()),
        'nango-proxy-$any_header': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy PATCH request',
      description: 'Make a PATCH request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', v.object({ anyPath: v.string() })),
    validator(
      'header',
      v.object({
        'connection-id': v.string(),
        'provider-config-key': v.string(),
        retries: v.optional(v.string()),
        'base-url-override': v.optional(v.string()),
        decompress: v.optional(v.string()),
        'nango-proxy-$any_header': v.optional(v.string()),
      }),
    ),
    validator('json', v.partial(v.object({ $ANY_BODY_PARAMS: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
