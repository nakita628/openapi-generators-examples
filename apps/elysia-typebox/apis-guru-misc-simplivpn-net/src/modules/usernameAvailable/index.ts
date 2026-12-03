import { Elysia, t } from 'elysia'
import { EnableUserSchema } from '../../components/schemas'
import { UsernameAvailableModel } from './model'

export const usernameAvailable = new Elysia()
  .model({ EnableUser: EnableUserSchema })
  .post('/username-available', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnableUser',
    response: { 200: t.Void() },
    detail: {
      tags: ['SimpliVPNAPI'],
      summary: 'UsernameAvailable',
      description:
        "This route allows VPN Admin user's to check if a specific username is available before registering an account username. This route can only be called using your api key supplied to you from SimpliVPN.",
      operationId: 'UsernameAvailable',
    },
  })
