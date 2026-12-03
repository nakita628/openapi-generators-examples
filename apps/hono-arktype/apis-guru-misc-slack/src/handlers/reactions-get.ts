import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reactionsGetHandler = new Hono().get(
  '/reactions.get',
  sValidator(
    'query',
    type({
      token: 'string',
      'channel?': 'string',
      'file?': 'string',
      'file_comment?': 'string',
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timestamp?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
