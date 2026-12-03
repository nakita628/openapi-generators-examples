import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FreeBusyRequestSchema, FreeBusyResponseSchema } from '../components'

export const freeBusyHandler = new Hono().post(
  '/freeBusy',
  describeRoute({
    description: 'Returns free/busy information for a set of calendars.',
    operationId: 'calendar.freebusy.query',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FreeBusyResponseSchema) } },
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
    tags: ['freebusy'],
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
  validator('json', FreeBusyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
