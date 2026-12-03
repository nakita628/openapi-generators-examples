import { Elysia } from 'elysia'
import { UserDeletionRequestSchema } from '../../components/schemas'
import { UserdeletionModel } from './model'

export const userdeletion = new Elysia()
  .model({ UserDeletionRequest: UserDeletionRequestSchema })
  .post('/userDeletion/userDeletionRequests:upsert', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UserdeletionModel.analyticsUserDeletionUserDeletionRequestUpsertQuery,
    body: 'UserDeletionRequest',
    response: { 200: 'UserDeletionRequest' },
    detail: {
      tags: ['userDeletion'],
      description: 'Insert or update a user deletion requests.',
      operationId: 'analytics.userDeletion.userDeletionRequest.upsert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.user.deletion'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.user.deletion'],
        },
      ],
    },
  })
