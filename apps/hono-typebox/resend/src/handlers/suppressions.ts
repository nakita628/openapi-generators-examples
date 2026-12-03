import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateSuppressionOptionsSchema,
  BatchAddSuppressionsOptionsSchema,
  BatchRemoveSuppressionsOptionsSchema,
} from '../components'

export const suppressionsHandler = new Hono()
  .get(
    '/suppressions',
    tbValidator(
      'query',
      Type.Object({
        origin: Type.Optional(
          Type.Union([Type.Literal('bounce'), Type.Literal('complaint'), Type.Literal('manual')]),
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
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/suppressions', tbValidator('json', CreateSuppressionOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/suppressions/batch/add',
    tbValidator('json', BatchAddSuppressionsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions/batch/remove',
    tbValidator('json', BatchRemoveSuppressionsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppressions/:suppression',
    tbValidator('param', Type.Object({ suppression: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppressions/:suppression',
    tbValidator('param', Type.Object({ suppression: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
