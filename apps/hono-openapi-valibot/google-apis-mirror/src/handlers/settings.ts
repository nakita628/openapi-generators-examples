import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ id: v.string() })),
  validator(
    'query',
    v.object({
      alt: v.optional(v.literal('json'), 'json'),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
