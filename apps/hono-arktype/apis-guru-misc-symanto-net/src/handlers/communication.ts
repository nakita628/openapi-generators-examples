import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PostRequestSchema } from '../components'

export const communicationHandler = new Hono().post(
  '/communication',
  sValidator(
    'query',
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  sValidator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
