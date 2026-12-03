import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TypesIdSchema } from '../components'

export const updateByQueryHandler = new Hono().post(
  '/_update_by_query/:task_id/_rethrottle',
  tbValidator('param', Type.Object({ task_id: TypesIdSchema })),
  tbValidator(
    'query',
    Type.Object({
      requests_per_second: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
