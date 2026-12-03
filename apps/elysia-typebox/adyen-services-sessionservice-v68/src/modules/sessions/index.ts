import { Elysia } from 'elysia'
import { CreateSessionRequestSchema, CreateSessionResponseSchema } from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    CreateSessionRequest: CreateSessionRequestSchema,
    CreateSessionResponse: CreateSessionResponseSchema,
  })
  .post('/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSessionRequest',
    response: { 201: 'CreateSessionResponse' },
    detail: {
      tags: ['General'],
      summary: 'Create a communication session',
      description:
        'Establishes a secure communications session between the POS Mobile SDK and the Adyen payments platform, through mutual authentication. \nThe request sends a setup token that identifies the SDK and the device. The response returns a session token that the SDK can use to authenticate responses received from the Adyen payments platform.\n>This request applies to **mobile in-person** transactions. You cannot use this request to create online payments sessions. \n\n',
      operationId: 'post-sessions',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
