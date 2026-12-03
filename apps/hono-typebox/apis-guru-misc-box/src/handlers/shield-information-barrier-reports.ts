import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ShieldInformationBarrierReferenceSchema } from '../components'

export const shieldInformationBarrierReportsHandler = new Hono()
  .get(
    '/shield_information_barrier_reports',
    tbValidator(
      'query',
      Type.Object({
        shield_information_barrier_id: Type.String(),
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
    '/shield_information_barrier_reports',
    tbValidator('json', ShieldInformationBarrierReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_reports/:shield_information_barrier_report_id',
    tbValidator('param', Type.Object({ shield_information_barrier_report_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
