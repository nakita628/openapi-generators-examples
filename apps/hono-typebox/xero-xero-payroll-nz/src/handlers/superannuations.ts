import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BenefitSchema } from '../components'

export const superannuationsHandler = new Hono()
  .get(
    '/Superannuations',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Superannuations',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BenefitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Superannuations/:SuperannuationID',
    tbValidator('param', Type.Object({ SuperannuationID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
