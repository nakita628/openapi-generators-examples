import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QueryInputSchemaSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  sValidator(
    'query',
    type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  sValidator('json', QueryInputSchemaSchema),
  (c) => { throw new Error('Not implemented') },
)
