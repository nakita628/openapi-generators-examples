import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SentinelOnePostureProviderUpdateRequestSchema } from '../components'

export const sentinelonePostureProvidersHandler = new Hono()
  .get(
    '/sentinelone_posture_providers',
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
  .get(
    '/sentinelone_posture_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentinelone_posture_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SentinelOnePostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentinelone_posture_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sentinelone_posture_providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SentinelOnePostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
