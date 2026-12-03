import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    sValidator('param', z.object({ anyPath: z.string() })),
    sValidator('query', z.object({ $ANY_QUERY_PARAMS: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ anyPath: z.string() })),
    sValidator(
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
    sValidator('json', z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    sValidator('param', z.object({ anyPath: z.string() })),
    sValidator(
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
    sValidator('json', z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    sValidator('param', z.object({ anyPath: z.string() })),
    sValidator('query', z.object({ $ANY_QUERY_PARAMS: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ anyPath: z.string() })),
    sValidator(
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
    sValidator('json', z.object({ $ANY_BODY_PARAMS: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
