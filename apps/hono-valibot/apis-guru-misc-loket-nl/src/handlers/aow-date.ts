import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const aowDateHandler = new Hono().get(
  '/aowDate',
  sValidator(
    'query',
    v.object({
      dateOfBirth: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
        v.metadata({ examples: ['Bearer <TOKEN>'] }),
      ),
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json;version=2018-01-01'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
