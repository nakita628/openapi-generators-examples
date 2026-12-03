import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const assetsHandler = new Hono().get(
  '/assets/:id',
  sValidator('param', v.object({ id: v.string() })),
  sValidator(
    'query',
    v.partial(
      v.object({
        key: v.string(),
        transforms: v.string(),
        download: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
