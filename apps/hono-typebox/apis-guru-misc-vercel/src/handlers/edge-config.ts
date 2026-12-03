import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const edgeConfigHandler = new Hono()
  .get(
    '/edge-config',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge-config',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        items: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Union([
              Type.Union([
                Type.String(),
                Type.Number(),
                Type.Boolean(),
                Type.Null(),
                Type.Object({}),
              ]),
              Type.Array(
                Type.Union([
                  Type.String(),
                  Type.Number(),
                  Type.Boolean(),
                  Type.Null(),
                  Type.Object({}),
                ]),
              ),
            ]),
            { propertyNames: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 256 }) },
          ),
        ),
        slug: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 32 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge-config/:edgeConfigId',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({ slug: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 32 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/item/:edgeConfigItemKey',
    tbValidator(
      'param',
      Type.Object({ edgeConfigId: Type.String(), edgeConfigItemKey: Type.String() }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/items',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Union([
              Type.Object({
                key: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 256 }),
                operation: Type.Union([
                  Type.Literal('create'),
                  Type.Literal('update'),
                  Type.Literal('upsert'),
                ]),
                value: Type.Union([
                  Type.Union([
                    Type.String(),
                    Type.Number(),
                    Type.Boolean(),
                    Type.Null(),
                    Type.Object({}),
                  ]),
                  Type.Array(
                    Type.Union([
                      Type.String(),
                      Type.Number(),
                      Type.Boolean(),
                      Type.Null(),
                      Type.Object({}),
                    ]),
                  ),
                ]),
              }),
              Type.Object({
                key: Type.String({ pattern: '^[\\\\w-]+$', maxLength: 256 }),
                operation: Type.Literal('delete'),
              }),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge-config/:edgeConfigId/token',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({ label: Type.String({ maxLength: 52 }) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/token/:token',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String(), token: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/tokens',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId/tokens',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({ tokens: Type.Array(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
