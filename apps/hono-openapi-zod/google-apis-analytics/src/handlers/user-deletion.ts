import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  validator('json', UserDeletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
