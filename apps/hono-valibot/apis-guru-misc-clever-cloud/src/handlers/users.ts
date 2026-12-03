import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WannabeUserSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          invitationKey: v.string(),
          addonBetaInvitationKey: v.string(),
          email: v.string(),
          pass: v.string(),
          url_next: v.string(),
          terms: v.string(),
        }),
      ),
    ),
    sValidator('json', WannabeUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/:id/applications', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId/git-info', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
