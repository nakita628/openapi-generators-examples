import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CollectionTypeSchema } from '../components'

export const userViewsHandler = new Hono()
  .get(
    '/UserViews',
    sValidator(
      'query',
      type({
        'userId?': 'string.uuid',
        'includeExternalContent?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'presetViews?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CollectionTypeSchema).array(),
        ),
        'includeHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/UserViews/GroupingOptions',
    sValidator('query', type({ 'userId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
