import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('json', FreeBusyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
