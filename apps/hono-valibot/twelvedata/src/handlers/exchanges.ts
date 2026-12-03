import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypeEnumSchema, FormatEnumSchema } from '../components'

export const exchangesHandler = new Hono().get(
  '/exchanges',
  sValidator(
    'query',
    v.object({
      type: v.optional(TypeEnumSchema),
      name: v.optional(v.string()),
      code: v.optional(v.string()),
      country: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.string(), ';'),
      show_plan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
