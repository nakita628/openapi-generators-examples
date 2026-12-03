import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RoleSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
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
  .post('/roles', sValidator('json', RoleSchema), (c) => { throw new Error('Not implemented') })
  .get('/roles/:role_name', sValidator('param', z.object({ role_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/roles/:role_name', sValidator('param', z.object({ role_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:role_name',
    sValidator('param', z.object({ role_name: z.string() })),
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
    sValidator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
