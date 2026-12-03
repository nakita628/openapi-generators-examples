import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserDeletionRequestSchema } from '../components'

export const userDeletionHandler = new Hono().post(
  '/userDeletion/userDeletionRequests:upsert',
  describeRoute({
    description: 'Insert or update a user deletion requests.',
    operationId: 'analytics.userDeletion.userDeletionRequest.upsert',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(UserDeletionRequestSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/analytics.user.deletion'],
        Oauth2c: ['https://www.googleapis.com/auth/analytics.user.deletion'],
      },
    ],
    tags: ['userDeletion'],
  }),
  validator(
    'query',
    type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    }),
  ),
  validator('json', UserDeletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
