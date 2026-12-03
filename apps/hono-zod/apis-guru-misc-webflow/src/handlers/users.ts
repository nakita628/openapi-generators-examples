import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PatchUserIdSchema, PostUsersSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/users', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchUserIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
