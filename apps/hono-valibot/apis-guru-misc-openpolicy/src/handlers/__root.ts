import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { QueryInputSchemaSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  sValidator(
    'query',
    v.partial(
      v.object({
        pretty: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  sValidator('json', QueryInputSchemaSchema),
  (c) => { throw new Error('Not implemented') },
)
