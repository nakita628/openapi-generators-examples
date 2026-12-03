import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema } from '../components'

export const macrosHandler = new Hono()
  .get(
    '/macros/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/macros',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(50)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        updated_since: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
