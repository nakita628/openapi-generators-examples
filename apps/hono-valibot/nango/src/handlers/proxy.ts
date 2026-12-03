import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    sValidator('param', v.object({ anyPath: v.string() })),
    sValidator('query', v.object({ $ANY_QUERY_PARAMS: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ anyPath: v.string() })),
    sValidator(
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
    sValidator('json', v.partial(v.object({ $ANY_BODY_PARAMS: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    sValidator('param', v.object({ anyPath: v.string() })),
    sValidator(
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
    sValidator('json', v.partial(v.object({ $ANY_BODY_PARAMS: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    sValidator('param', v.object({ anyPath: v.string() })),
    sValidator('query', v.object({ $ANY_QUERY_PARAMS: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ anyPath: v.string() })),
    sValidator(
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
    sValidator('json', v.partial(v.object({ $ANY_BODY_PARAMS: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
