import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ClientTokenRequestSchema,
  ActorUpdateRequestSchema,
  ActorCreateRequestSchema,
} from '../components'

export const actorsHandler = new Hono()
  .get(
    '/actors/:actor_id/external_identities',
    tbValidator('param', Type.Object({ actor_id: Type.String() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/actors/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/actors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ActorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actors/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/actors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ActorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens',
    tbValidator('param', Type.Object({ actor_id: Type.String() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actors/:actor_id/client_tokens',
    tbValidator('param', Type.Object({ actor_id: Type.String() })),
    tbValidator('json', ClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens',
    tbValidator('param', Type.Object({ actor_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens/:id',
    tbValidator('param', Type.Object({ actor_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens/:id',
    tbValidator('param', Type.Object({ actor_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/external_identities/:id',
    tbValidator('param', Type.Object({ actor_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/external_identities/:id',
    tbValidator('param', Type.Object({ actor_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors',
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
        email: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/actors', tbValidator('json', ActorCreateRequestSchema), (c) => { throw new Error('Not implemented') })
