import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateTrafficAllocationDTOSchema } from '../components'

export const trafficAllocationsHandler = new Hono()
  .get(
    '/traffic-allocations',
    tbValidator(
      'query',
      Type.Object({
        assistantId: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/traffic-allocations', tbValidator('json', CreateTrafficAllocationDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/traffic-allocations/latest',
    tbValidator('query', Type.Object({ assistantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traffic-allocations/metrics',
    tbValidator(
      'query',
      Type.Object({
        assistantId: Type.String(),
        from: Type.String({ format: 'date-time' }),
        to: Type.String({ format: 'date-time' }),
        bucket: Type.Optional(Type.Union([Type.Literal('hour'), Type.Literal('day')])),
        structuredOutputIds: Type.Optional(Type.Array(Type.Any(), { maxItems: 5 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traffic-allocations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
