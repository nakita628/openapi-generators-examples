import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateContactPropertyOptionsSchema,
  UpdateContactPropertyOptionsSchema,
} from '../components'

export const contactPropertiesHandler = new Hono()
  .get(
    '/contact-properties',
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
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/contact-properties', sValidator('json', CreateContactPropertyOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/contact-properties/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/contact-properties/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/contact-properties/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateContactPropertyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
