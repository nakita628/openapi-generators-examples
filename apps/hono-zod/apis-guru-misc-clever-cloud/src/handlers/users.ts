import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WannabeUserSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    sValidator(
      'query',
      z.object({
        invitationKey: z.string().exactOptional(),
        addonBetaInvitationKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        pass: z.string().exactOptional(),
        url_next: z.string().exactOptional(),
        terms: z.string().exactOptional(),
      }),
    ),
    sValidator('json', WannabeUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/:id/applications', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId/git-info', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
