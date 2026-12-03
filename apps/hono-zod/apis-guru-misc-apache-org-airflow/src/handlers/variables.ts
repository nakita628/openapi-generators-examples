import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VariableSchema } from '../components'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/variables', sValidator('json', VariableSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/variables/:variable_key',
    sValidator('param', z.object({ variable_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variable_key',
    sValidator('param', z.object({ variable_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variable_key',
    sValidator('param', z.object({ variable_key: z.string() })),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
