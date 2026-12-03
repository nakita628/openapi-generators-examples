import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorSchema, AlertmanagersOutputBodySchema } from '../components'

export const alertmanagersHandler = new Hono().get(
  '/alertmanagers',
  describeRoute({
    tags: ['alerts'],
    summary: 'Get Alertmanager discovery',
    operationId: 'alertmanagers',
    responses: {
      '200': {
        description: 'Alertmanager targets retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(AlertmanagersOutputBodySchema),
            examples: {
              alertmanagerDiscovery: {
                summary: 'Alertmanager discovery results',
                value: {
                  data: {
                    activeAlertmanagers: [{ url: 'http://demo.prometheus.io:9093/api/v2/alerts' }],
                    droppedAlertmanagers: [],
                  },
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving Alertmanager targets.',
        content: {
          'application/json': {
            schema: resolver(ErrorSchema),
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
