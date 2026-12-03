import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PolicyCreateRequestSchema, PolicyUpdateRequestSchema } from '../components'

export const policiesHandler = new Hono()
  .get('/policies/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/policies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/policies/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/policies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        resource_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies', sValidator('json', PolicyCreateRequestSchema), (c) => { throw new Error('Not implemented') })
