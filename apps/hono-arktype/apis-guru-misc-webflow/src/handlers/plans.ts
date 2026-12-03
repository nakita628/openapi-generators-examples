import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
    sValidator(
      'query',
      type({ 'owner?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/plans', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/plans/:planId', sValidator('param', type({ planId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/plans/:planId',
    sValidator('param', type({ planId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
