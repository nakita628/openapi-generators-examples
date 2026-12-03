import { Elysia } from 'elysia'
import { SessionSchema } from '../../components/schemas'
import { SessionModel } from './model'

export const session = new Elysia()
  .model({ Session: SessionSchema })
  .get('/session', () => { throw new Error('Not implemented') }, {
    response: { 200: SessionModel.getSessionResponse200 },
    detail: {
      tags: [],
      description: 'Returns member id of user logged',
      operationId: 'getSession',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
