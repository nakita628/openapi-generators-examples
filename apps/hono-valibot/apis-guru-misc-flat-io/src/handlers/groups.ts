import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get('/groups/:group', sValidator('param', v.object({ group: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group/scores',
    sValidator('param', v.object({ group: v.string() })),
    sValidator('query', v.partial(v.object({ parent: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/users',
    sValidator('param', v.object({ group: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ source: v.picklist(['googleClassroom', 'microsoftGraph', 'clever']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
