import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const registerHandler = new Hono().post(
  '/register',
  sValidator(
    'query',
    v.object({
      email: v.pipe(v.string(), v.email()),
      password: v.string(),
      cgu: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      firstname: v.optional(v.string()),
      lastname: v.optional(v.string()),
      metadata: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.any()),
            ),
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
