import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ChannelSchema, DisplayNameUserSchema, ImageUrlSchema, NameUserSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/users',
    tbValidator(
      'json',
      Type.Object(
        {
          display_name: Type.Optional(DisplayNameUserSchema),
          image_url: Type.Optional(ImageUrlSchema),
          name: Type.Optional(NameUserSchema),
        },
        { description: 'Create a Member in invite state ' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id', tbValidator('param', Type.Object({ user_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        channels: Type.Optional(ChannelSchema),
        display_name: Type.Optional(DisplayNameUserSchema),
        image_url: Type.Optional(ImageUrlSchema),
        name: Type.Optional(NameUserSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/conversations',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
