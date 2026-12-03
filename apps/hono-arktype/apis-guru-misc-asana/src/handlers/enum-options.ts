import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EnumOptionRequestSchema } from '../components'

export const enumOptionsHandler = new Hono().put(
  '/enum_options/:enum_option_gid',
  sValidator('param', type({ enum_option_gid: 'string' })),
  sValidator(
    'query',
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  sValidator('json', type({ 'data?': EnumOptionRequestSchema })),
  (c) => { throw new Error('Not implemented') },
)
