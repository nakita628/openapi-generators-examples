import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  (c) => { throw new Error('Not implemented') },
)
