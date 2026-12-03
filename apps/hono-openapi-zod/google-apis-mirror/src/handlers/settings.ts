import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SettingSchema } from '../components'

export const settingsHandler = new Hono().get(
  '/settings/:id',
  describeRoute({
    description: 'Gets a single setting by ID.',
    operationId: 'mirror.settings.get',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(SettingSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
        Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
      },
    ],
    tags: ['settings'],
  }),
  validator('param', z.object({ id: z.string() })),
  validator(
    'query',
    z.object({
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
