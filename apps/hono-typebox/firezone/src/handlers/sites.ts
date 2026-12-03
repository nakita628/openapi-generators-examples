import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  GatewayCreateRequestSchema,
  GatewayUpdateRequestSchema,
  SiteUpdateRequestSchema,
  SiteCreateRequestSchema,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites/:site_id/gateways/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/gateways/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    tbValidator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateways/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id/gateways/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    tbValidator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens/:id',
    tbValidator('param', Type.Object({ site_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_cursor: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sites', tbValidator('json', SiteCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/sites/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sites/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateway_tokens',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/gateways',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_cursor: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        ipv4: Type.Optional(Type.String()),
        ipv6: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', GatewayCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token/rotate',
    tbValidator('param', Type.Object({ site_id: Type.String(), gateway_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token',
    tbValidator('param', Type.Object({ site_id: Type.String(), gateway_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
