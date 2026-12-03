import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GroupsSchema } from '../components'

export const groupsHandler = new Hono().post(
  '/groups/v1/groups/:groupId/archive',
  describeRoute({
    description: 'Inserts a new mail into the archive of the Google group.',
    operationId: 'groupsmigration.archive.insert',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GroupsSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/apps.groups.migration'],
        Oauth2c: ['https://www.googleapis.com/auth/apps.groups.migration'],
      },
    ],
    tags: ['archive'],
  }),
  validator('param', z.object({ groupId: z.string() })),
  validator(
    'query',
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
