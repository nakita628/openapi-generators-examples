import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhookUpdateJsonHandler = new Hono().put(
  '/webhook.update.json',
  sValidator(
    'query',
    v.object({
      id: v.string(),
      callback: v.optional(v.string()),
      label: v.optional(v.string()),
      fields: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
