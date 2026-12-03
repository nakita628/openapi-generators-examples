import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, NotificationsOutputBodySchema } from '../components'

export const notificationsHandler = new Hono().get(
  '/notifications',
  describeRoute({
    tags: ['notifications'],
    summary: 'Get notifications',
    operationId: 'get-notifications',
    responses: {
      '200': {
        description: 'Notifications retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotificationsOutputBodySchema)),
            examples: {
              notifications: {
                summary: 'Server notifications',
                value: {
                  data: [
                    {
                      active: true,
                      date: '2026-01-02T16:14:50.046Z',
                      text: 'Configuration reload has failed.',
                    },
                  ],
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving notifications.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            examples: {
              tsdbNotReady: {
                summary: 'TSDB not ready',
                value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
              },
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
