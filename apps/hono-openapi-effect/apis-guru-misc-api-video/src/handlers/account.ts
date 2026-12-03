import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AccountSchema, NotFoundSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    deprecated: true,
    description:
      'Deprecated. Authenticate and get a token, then you can use the bearer token here to retrieve details about your account.',
    operationId: 'GET_account',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  environment: 'production',
                  features: [
                    'app.dynamic_metadata',
                    'app.event_log',
                    'player.white_label',
                    'stats.player_events',
                    'transcode.mp4_support',
                  ],
                  quota: { quotaRemaining: 54, quotaTotal: 60, quotaUsed: 6 },
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
          },
        },
        description: 'Success',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  name: '',
                  status: 404,
                  title: 'The requested resource was not found.',
                  type: 'https://docs.api.video/docs/resourcenot_found',
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
          },
        },
        description: 'Not Found',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Show account',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
