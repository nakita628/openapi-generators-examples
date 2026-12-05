import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StartTaskSeriesBodySchema, UpdateTaskSeriesBodySchema } from '../components'

export const crmHandler = new Hono()
  .post('/crm/task-series/2026-09', tbValidator('json', StartTaskSeriesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/task-series/2026-09/:taskId',
    tbValidator(
      'param',
      Type.Object({
        taskId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ examples: [null], pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/task-series/2026-09/:taskId',
    tbValidator(
      'param',
      Type.Object({
        taskId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ examples: [null], pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/task-series/2026-09/:taskId',
    tbValidator(
      'param',
      Type.Object({
        taskId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ examples: [null], pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateTaskSeriesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
