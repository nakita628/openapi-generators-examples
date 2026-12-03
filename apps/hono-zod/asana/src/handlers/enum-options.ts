import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EnumOptionSchema } from '../components'

export const enumOptionsHandler = new Hono().put(
  '/enum_options/:enum_option_gid',
  sValidator('param', z.object({ enum_option_gid: z.string() })),
  sValidator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['color', 'enabled', 'name'])),
        )
        .exactOptional(),
    }),
  ),
  sValidator('json', z.object({ data: EnumOptionSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
