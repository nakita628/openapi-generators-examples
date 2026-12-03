import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const signTemplatesHandler = new Hono()
  .get(
    '/sign_templates',
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
