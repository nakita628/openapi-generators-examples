import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DefenderPostureProviderUpdateRequestSchema } from '../components'

export const defenderPostureProvidersHandler = new Hono()
  .get(
    '/defender_posture_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/defender_posture_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', DefenderPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/defender_posture_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/defender_posture_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', DefenderPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/defender_posture_providers',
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
