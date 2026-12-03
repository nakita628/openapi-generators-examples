import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { LabelSchema } from '../components'

export const rtcHandler = new Hono().get(
  '/rtc/sessions',
  describeRoute({
    description: 'Gets a list of active RTCsessions\nOauthScopes: CALLS',
    operationId: 'getActiveSessions',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(LabelSchema)) } },
        description: 'The list of active RTCsessions was returned',
      },
      '401': { description: 'The authentication was not successful' },
      '500': {
        description:
          'The server encountered an internal error and the operation could not be completed.',
      },
      '503': { description: 'The server is currently unable to receive requests.' },
    },
    security: [{ oauth: ['ALL', 'CALLS'] }],
    summary: 'Gets a list of active sessions',
    tags: ['RTC'],
  }),
  (c) => { throw new Error('Not implemented') },
)
