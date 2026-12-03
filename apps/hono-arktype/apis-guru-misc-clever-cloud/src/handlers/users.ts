import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WannabeUserSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    sValidator(
      'query',
      type({
        'invitationKey?': 'string',
        'addonBetaInvitationKey?': 'string',
        'email?': 'string',
        'pass?': 'string',
        'url_next?': 'string',
        'terms?': 'string',
      }),
    ),
    sValidator('json', WannabeUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:id/applications', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId/git-info', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
