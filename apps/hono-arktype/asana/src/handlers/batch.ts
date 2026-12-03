import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchRequestSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator(
    'query',
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'body' | 'headers' | 'status_code'").array(),
      ),
    }),
  ),
  sValidator('json', type({ 'data?': BatchRequestSchema })),
  (c) => { throw new Error('Not implemented') },
)
