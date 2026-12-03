import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy GET request',
      description: 'Make a GET request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', type({ anyPath: 'string' })),
    validator('query', type({ $ANY_QUERY_PARAMS: 'string' })),
    validator(
      'header',
      type({
        'connection-id': 'string',
        'provider-config-key': 'string',
        'retries?': 'string',
        'retry-on?': 'string',
        'base-url-override?': 'string',
        'decompress?': 'string',
        'nango-proxy-$any_header?': 'string',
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
    validator('param', type({ anyPath: 'string' })),
    validator(
      'header',
      type({
        'connection-id': 'string',
        'provider-config-key': 'string',
        'retries?': 'string',
        'base-url-override?': 'string',
        'decompress?': 'string',
        'nango-proxy-$any_header?': 'string',
      }),
    ),
    validator('json', type({ '$ANY_BODY_PARAMS?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy POST request',
      description: 'Make a POST request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', type({ anyPath: 'string' })),
    validator(
      'header',
      type({
        'connection-id': 'string',
        'provider-config-key': 'string',
        'retries?': 'string',
        'base-url-override?': 'string',
        'decompress?': 'string',
        'nango-proxy-$any_header?': 'string',
      }),
    ),
    validator('json', type({ '$ANY_BODY_PARAMS?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy DELETE request',
      description: 'Make a DELETE request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', type({ anyPath: 'string' })),
    validator('query', type({ $ANY_QUERY_PARAMS: 'string' })),
    validator(
      'header',
      type({
        'connection-id': 'string',
        'provider-config-key': 'string',
        'retries?': 'string',
        'base-url-override?': 'string',
        'decompress?': 'string',
        'nango-proxy-$any_header?': 'string',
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
    validator('param', type({ anyPath: 'string' })),
    validator(
      'header',
      type({
        'connection-id': 'string',
        'provider-config-key': 'string',
        'retries?': 'string',
        'base-url-override?': 'string',
        'decompress?': 'string',
        'nango-proxy-$any_header?': 'string',
      }),
    ),
    validator('json', type({ '$ANY_BODY_PARAMS?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
