import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ApplicationRequestSchema, TierRequestSchema } from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups/applications',
    tbValidator(
      'query',
      Type.Object({
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '10',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        start_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/groups/applications', tbValidator('json', ApplicationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/applications/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/applications/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/applications/:id/tiers',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/applications/:id/tiers',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/applications/:id/tiers/:tier-id',
    tbValidator('param', Type.Object({ id: Type.String(), 'tier-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/applications/:id/tiers/:tier-id',
    tbValidator('param', Type.Object({ id: Type.String(), 'tier-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/tiers/:tier-id',
    tbValidator('param', Type.Object({ 'tier-id': Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
