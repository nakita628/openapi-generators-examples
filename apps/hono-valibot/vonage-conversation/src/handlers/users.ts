import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ChannelSchema, DisplayNameUserSchema, ImageUrlSchema, NameUserSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/users',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            display_name: DisplayNameUserSchema,
            image_url: ImageUrlSchema,
            name: NameUserSchema,
          }),
        ),
        v.description('Create a Member in invite state '),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:user_id',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          channels: ChannelSchema,
          display_name: DisplayNameUserSchema,
          image_url: ImageUrlSchema,
          name: NameUserSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id/conversations',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
