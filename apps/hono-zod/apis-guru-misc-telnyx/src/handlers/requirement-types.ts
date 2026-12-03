import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const requirementTypesHandler = new Hono()
  .get(
    '/requirement_types',
    sValidator(
      'query',
      z.object({
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['utility bill'] })
          .exactOptional(),
        'sort[]': z
          .enum(['created_at', 'name', 'updated_at'])
          .meta({ examples: ['country_code'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/requirement_types/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
