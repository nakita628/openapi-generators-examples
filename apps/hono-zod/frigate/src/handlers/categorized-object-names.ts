import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categorizedObjectNamesHandler = new Hono().get(
  '/categorized_object_names',
  sValidator(
    'query',
    z.object({
      object_type: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
