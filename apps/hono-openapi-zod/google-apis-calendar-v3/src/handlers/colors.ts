import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  (c) => { throw new Error('Not implemented') },
)
