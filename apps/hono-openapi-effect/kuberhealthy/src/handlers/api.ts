import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EventSummarySchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/events',
    describeRoute({
      summary: 'List Kubernetes events for a check',
      responses: {
        '200': {
          description: 'Event list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventSummarySchema))),
            },
          },
        },
        '400': { description: 'Missing parameters' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs',
    describeRoute({
      summary: 'Retrieve logs for a checker pod',
      responses: {
        '200': {
          description: 'Pod logs',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '400': { description: 'Missing parameters' },
        '406': { description: 'Unsupported format' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          healthcheck: Schema.String,
          pod: Schema.String,
          format: Schema.Literal('text'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs/stream',
    describeRoute({
      summary: 'Stream logs for a running checker pod',
      responses: {
        '200': {
          description: 'Streaming pod logs',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '400': { description: 'Missing parameters' },
        '409': { description: 'Pod not running' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String, pod: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/run',
    describeRoute({
      summary: 'Trigger an immediate healthcheck run',
      responses: {
        '202': { description: 'Run started' },
        '400': { description: 'Missing parameters' },
        '404': { description: 'Check not found' },
        '409': { description: 'Check already running' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
