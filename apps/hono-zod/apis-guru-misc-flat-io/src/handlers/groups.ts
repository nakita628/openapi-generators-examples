import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsHandler = new Hono()
  .get('/groups/:group', sValidator('param', z.object({ group: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group/scores',
    sValidator('param', z.object({ group: z.string() })),
    sValidator('query', z.object({ parent: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/users',
    sValidator('param', z.object({ group: z.string() })),
    sValidator(
      'query',
      z.object({ source: z.enum(['googleClassroom', 'microsoftGraph', 'clever']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
