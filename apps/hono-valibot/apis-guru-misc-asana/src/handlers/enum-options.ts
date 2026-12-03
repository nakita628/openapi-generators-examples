import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EnumOptionRequestSchema } from '../components'

export const enumOptionsHandler = new Hono().put(
  '/enum_options/:enum_option_gid',
  sValidator('param', v.object({ enum_option_gid: v.string() })),
  sValidator(
    'query',
    v.partial(
      v.object({
        opt_pretty: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        opt_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
  ),
  sValidator('json', v.partial(v.object({ data: EnumOptionRequestSchema }))),
  (c) => { throw new Error('Not implemented') },
)
