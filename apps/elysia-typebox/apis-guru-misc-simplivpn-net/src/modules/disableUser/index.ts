import { Elysia, t } from 'elysia'
import { DisableUserSchema } from '../../components/schemas'
import { DisableUserModel } from './model'

export const disableUser = new Elysia()
  .model({ DisableUser: DisableUserSchema })
  .post('/disable-user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DisableUser',
    response: { 200: t.Void() },
    detail: {
      tags: ['SimpliVPNAPI'],
      summary: 'DisableUser',
      description: "This route allows you to disable a user's vpn access.",
      operationId: 'DisableUser',
    },
  })
