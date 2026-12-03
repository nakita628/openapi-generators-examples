import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ChannelSchema, DisplayNameUserSchema, ImageUrlSchema, NameUserSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/users',
    sValidator(
      'json',
      type({
        'display_name?': DisplayNameUserSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameUserSchema,
      }).describe('Create a Member in invite state '),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:user_id',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'json',
      type({
        'channels?': ChannelSchema,
        'display_name?': DisplayNameUserSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameUserSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/conversations', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
