import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ExternalAccountKeySchema } from '../components'

export const v1beta1Handler = new Hono().post(
  '/v1beta1/:parent/externalAccountKeys',
  describeRoute({
    description: 'Creates a new ExternalAccountKey bound to the project.',
    operationId: 'publicca.projects.locations.externalAccountKeys.create',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ExternalAccountKeySchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
    ],
    tags: ['projects'],
  }),
  validator('param', z.object({ parent: z.string() })),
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
  validator('json', ExternalAccountKeySchema),
  (c) => { throw new Error('Not implemented') },
)
