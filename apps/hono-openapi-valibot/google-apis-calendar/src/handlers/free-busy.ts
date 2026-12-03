import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('json', FreeBusyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
