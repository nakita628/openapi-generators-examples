import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    sValidator('param', type({ anyPath: 'string' })),
    sValidator('query', type({ $ANY_QUERY_PARAMS: 'string' })),
    sValidator(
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
    sValidator('param', type({ anyPath: 'string' })),
    sValidator(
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
    sValidator('json', type({ '$ANY_BODY_PARAMS?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    sValidator('param', type({ anyPath: 'string' })),
    sValidator(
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
    sValidator('json', type({ '$ANY_BODY_PARAMS?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    sValidator('param', type({ anyPath: 'string' })),
    sValidator('query', type({ $ANY_QUERY_PARAMS: 'string' })),
    sValidator(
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
    sValidator('param', type({ anyPath: 'string' })),
    sValidator(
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
    sValidator('json', type({ '$ANY_BODY_PARAMS?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
