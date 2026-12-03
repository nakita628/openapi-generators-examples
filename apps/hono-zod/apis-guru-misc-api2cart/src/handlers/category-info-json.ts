import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoryInfoJsonHandler = new Hono().get(
  '/category.info.json',
  sValidator(
    'query',
    z.object({
      id: z.string(),
      params: z.string().default('id,parent_id,name,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
