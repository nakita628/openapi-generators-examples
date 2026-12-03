import { Elysia, t } from 'elysia'
import { EnableUserSchema } from '../../components/schemas'
import { EnableUserModel } from './model'

export const enableUser = new Elysia()
  .model({ EnableUser: EnableUserSchema })
  .post('/enable-user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnableUser',
    response: { 200: t.Void() },
    detail: {
      tags: ['SimpliVPNAPI'],
      summary: 'EnableUser',
      description:
        "This route allows you to enable a user's vpn access. This route can only be called using your user's Bearer Auth token.",
      operationId: 'EnableUser',
    },
  })
