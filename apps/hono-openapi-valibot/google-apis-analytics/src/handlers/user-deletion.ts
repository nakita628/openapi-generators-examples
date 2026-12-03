import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  ),
  validator('json', UserDeletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
