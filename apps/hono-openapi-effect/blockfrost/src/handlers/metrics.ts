import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  MetricsSchema,
  MetricsEndpointsSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics',
    describeRoute({
      tags: ['Metrics'],
      summary: 'Blockfrost usage metrics',
      description: 'History of your Blockfrost usage metrics in the past 30 days.',
      responses: {
        '200': {
          description: 'Return the last 30 days of metrics',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetricsSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/endpoints',
    describeRoute({
      tags: ['Metrics'],
      summary: 'Blockfrost endpoint usage metrics',
      description: 'History of your Blockfrost usage metrics per endpoint in the past 30 days.\n',
      responses: {
        '200': {
          description: 'Return the last 30 days of metrics',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetricsEndpointsSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
