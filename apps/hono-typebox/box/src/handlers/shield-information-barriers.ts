import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EnterpriseBaseSchema } from '../components'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    tbValidator('param', Type.Object({ shield_information_barrier_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({
          description: 'The ID of the shield information barrier.',
          examples: ['1910967'],
        }),
        status: Type.Union([Type.Literal('pending'), Type.Literal('disabled')], {
          description: 'The desired status for the shield information barrier.',
          examples: ['pending'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barriers',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers',
    tbValidator('json', Type.Object({ enterprise: EnterpriseBaseSchema })),
    (c) => { throw new Error('Not implemented') },
  )
