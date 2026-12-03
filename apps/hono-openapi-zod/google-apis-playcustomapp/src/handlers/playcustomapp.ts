import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CustomAppSchema } from '../components'

export const playcustomappHandler = new Hono().post(
  '/playcustomapp/v1/accounts/:account/customApps',
  describeRoute({
    description: 'Creates a new custom app.',
    operationId: 'playcustomapp.accounts.customApps.create',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CustomAppSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
        Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
      },
    ],
    tags: ['accounts'],
  }),
  validator('param', z.object({ account: z.string() })),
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
