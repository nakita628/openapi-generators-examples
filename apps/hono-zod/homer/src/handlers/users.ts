import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserCreateSchema, UserPatchSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
        'filter[username]': z.string().exactOptional(),
        'filter[email]': z.string().exactOptional(),
        'filter[user_group]': z.string().exactOptional(),
        'filter[enabled]': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users', sValidator('json', UserCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator('json', UserPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
