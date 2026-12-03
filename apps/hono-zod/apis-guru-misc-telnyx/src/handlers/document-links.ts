import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentLinksHandler = new Hono().get(
  '/document_links',
  sValidator(
    'query',
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[document_id]': z
        .uuid()
        .meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] })
        .exactOptional(),
      'filter[linked_record_type]': z
        .string()
        .meta({ examples: ['porting_order'] })
        .exactOptional(),
      'filter[linked_resource_id]': z
        .uuid()
        .meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
