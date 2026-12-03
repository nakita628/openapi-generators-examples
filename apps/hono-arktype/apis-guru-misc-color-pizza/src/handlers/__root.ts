import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PossibleListsSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    type({
      'list?': PossibleListsSchema,
      'values?': 'string',
      'noduplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
