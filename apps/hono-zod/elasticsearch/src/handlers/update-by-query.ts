import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesIdSchema } from '../components'

export const updateByQueryHandler = new Hono().post(
  '/_update_by_query/:task_id/_rethrottle',
  sValidator('param', z.object({ task_id: TypesIdSchema })),
  sValidator(
    'query',
    z.object({
      requests_per_second: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
