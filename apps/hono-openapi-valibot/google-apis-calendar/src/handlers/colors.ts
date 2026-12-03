import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ColorsSchema } from '../components'

export const colorsHandler = new Hono().get(
  '/colors',
  describeRoute({
    description: 'Returns the color definitions for calendars and events.',
    operationId: 'calendar.colors.get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ColorsSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/calendar'],
        Oauth2c: ['https://www.googleapis.com/auth/calendar'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
      },
    ],
    tags: ['colors'],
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
  (c) => { throw new Error('Not implemented') },
)
