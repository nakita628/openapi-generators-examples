import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    tbValidator('param', Type.Object({ anyPath: Type.String() })),
    tbValidator('query', Type.Object({ $ANY_QUERY_PARAMS: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'connection-id': Type.String(),
        'provider-config-key': Type.String(),
        retries: Type.Optional(Type.String()),
        'retry-on': Type.Optional(Type.String()),
        'base-url-override': Type.Optional(Type.String()),
        decompress: Type.Optional(Type.String()),
        'nango-proxy-$any_header': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy/:anyPath',
    tbValidator('param', Type.Object({ anyPath: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'connection-id': Type.String(),
        'provider-config-key': Type.String(),
        retries: Type.Optional(Type.String()),
        'base-url-override': Type.Optional(Type.String()),
        decompress: Type.Optional(Type.String()),
        'nango-proxy-$any_header': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ $ANY_BODY_PARAMS: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    tbValidator('param', Type.Object({ anyPath: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'connection-id': Type.String(),
        'provider-config-key': Type.String(),
        retries: Type.Optional(Type.String()),
        'base-url-override': Type.Optional(Type.String()),
        decompress: Type.Optional(Type.String()),
        'nango-proxy-$any_header': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ $ANY_BODY_PARAMS: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    tbValidator('param', Type.Object({ anyPath: Type.String() })),
    tbValidator('query', Type.Object({ $ANY_QUERY_PARAMS: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'connection-id': Type.String(),
        'provider-config-key': Type.String(),
        retries: Type.Optional(Type.String()),
        'base-url-override': Type.Optional(Type.String()),
        decompress: Type.Optional(Type.String()),
        'nango-proxy-$any_header': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy/:anyPath',
    tbValidator('param', Type.Object({ anyPath: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'connection-id': Type.String(),
        'provider-config-key': Type.String(),
        retries: Type.Optional(Type.String()),
        'base-url-override': Type.Optional(Type.String()),
        decompress: Type.Optional(Type.String()),
        'nango-proxy-$any_header': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ $ANY_BODY_PARAMS: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
