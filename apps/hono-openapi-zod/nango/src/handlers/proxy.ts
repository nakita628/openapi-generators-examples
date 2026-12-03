import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy GET request',
      description: 'Make a GET request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', z.object({ anyPath: z.string() })),
    validator('query', z.object({ $ANY_QUERY_PARAMS: z.string() })),
    validator(
      'header',
      z.object({
        'connection-id': z.string(),
        'provider-config-key': z.string(),
        retries: z.string().exactOptional(),
        'retry-on': z.string().exactOptional(),
        'base-url-override': z.string().exactOptional(),
        decompress: z.string().exactOptional(),
        'nango-proxy-$any_header': z.string().exactOptional(),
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
    validator('param', z.object({ anyPath: z.string() })),
    validator(
      'header',
      z.object({
        'connection-id': z.string(),
        'provider-config-key': z.string(),
        retries: z.string().exactOptional(),
        'base-url-override': z.string().exactOptional(),
        decompress: z.string().exactOptional(),
        'nango-proxy-$any_header': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy POST request',
      description: 'Make a POST request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', z.object({ anyPath: z.string() })),
    validator(
      'header',
      z.object({
        'connection-id': z.string(),
        'provider-config-key': z.string(),
        retries: z.string().exactOptional(),
        'base-url-override': z.string().exactOptional(),
        decompress: z.string().exactOptional(),
        'nango-proxy-$any_header': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy DELETE request',
      description: 'Make a DELETE request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', z.object({ anyPath: z.string() })),
    validator('query', z.object({ $ANY_QUERY_PARAMS: z.string() })),
    validator(
      'header',
      z.object({
        'connection-id': z.string(),
        'provider-config-key': z.string(),
        retries: z.string().exactOptional(),
        'base-url-override': z.string().exactOptional(),
        decompress: z.string().exactOptional(),
        'nango-proxy-$any_header': z.string().exactOptional(),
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
    validator('param', z.object({ anyPath: z.string() })),
    validator(
      'header',
      z.object({
        'connection-id': z.string(),
        'provider-config-key': z.string(),
        retries: z.string().exactOptional(),
        'base-url-override': z.string().exactOptional(),
        decompress: z.string().exactOptional(),
        'nango-proxy-$any_header': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
