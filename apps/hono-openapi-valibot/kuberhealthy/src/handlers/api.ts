import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EventSummarySchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/events',
    describeRoute({
      summary: 'List Kubernetes events for a check',
      responses: {
        '200': {
          description: 'Event list',
          content: { 'application/json': { schema: resolver(v.array(EventSummarySchema)) } },
        },
        '400': { description: 'Missing parameters' },
      },
    }),
    validator('query', v.object({ namespace: v.string(), healthcheck: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs',
    describeRoute({
      summary: 'Retrieve logs for a checker pod',
      responses: {
        '200': {
          description: 'Pod logs',
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
        '400': { description: 'Missing parameters' },
        '406': { description: 'Unsupported format' },
      },
    }),
    validator(
      'query',
      v.object({
        namespace: v.string(),
        healthcheck: v.string(),
        pod: v.string(),
        format: v.literal('text'),
      }),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
        '400': { description: 'Missing parameters' },
        '409': { description: 'Pod not running' },
      },
    }),
    validator(
      'query',
      v.object({ namespace: v.string(), healthcheck: v.string(), pod: v.string() }),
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
    validator('query', v.object({ namespace: v.string(), healthcheck: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
