import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
    sValidator(
      'query',
      v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/plans', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/plans/:planId', sValidator('param', v.object({ planId: v.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/plans/:planId',
    sValidator('param', v.object({ planId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
