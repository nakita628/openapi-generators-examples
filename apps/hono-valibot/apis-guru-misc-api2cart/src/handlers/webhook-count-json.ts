import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhookCountJsonHandler = new Hono().get(
  '/webhook.count.json',
  sValidator(
    'query',
    v.partial(
      v.object({
        entity: v.string(),
        action: v.string(),
        active: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
