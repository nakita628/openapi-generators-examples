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
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/roles', sValidator('json', RoleSchema), (c) => { throw new Error('Not implemented') })
  .get('/roles/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/roles/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/roles/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
