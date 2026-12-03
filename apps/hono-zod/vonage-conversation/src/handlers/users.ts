import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ChannelSchema, DisplayNameUserSchema, ImageUrlSchema, NameUserSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/users',
    sValidator(
      'json',
      z
        .object({
          display_name: DisplayNameUserSchema.exactOptional(),
          image_url: ImageUrlSchema.exactOptional(),
          name: NameUserSchema.exactOptional(),
        })
        .meta({ description: 'Create a Member in invite state ' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:user_id',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.object({
        channels: ChannelSchema.exactOptional(),
        display_name: DisplayNameUserSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameUserSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id/conversations',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
