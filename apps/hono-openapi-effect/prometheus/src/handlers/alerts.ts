import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, AlertsOutputBodySchema } from '../components'

export const alertsHandler = new Hono().get(
  '/alerts',
  describeRoute({
    tags: ['alerts'],
    summary: 'Get active alerts',
    operationId: 'alerts',
    responses: {
      '200': {
        description: 'Active alerts retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AlertsOutputBodySchema)),
            examples: {
              activeAlerts: {
                summary: 'Currently active alerts',
                value: {
                  data: {
                    alerts: [
                      {
                        activeAt: '2026-01-02T13:30:00.000Z',
                        annotations: {
                          description:
                            'This is an alert meant to ensure that the entire alerting pipeline is functional. This alert is always firing, therefore it should always be firing in Alertmanager and always fire against a receiver. There are integrations with various notification mechanisms that send a notification when this alert is not firing. For example the "DeadMansSnitch" integration in PagerDuty.',
                          summary: 'Ensure entire alerting pipeline is functional',
                        },
                        labels: { alertname: 'Watchdog', severity: 'warning' },
                        state: 'firing',
                        value: '1e+00',
                      },
                    ],
                  },
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving alerts.',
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
