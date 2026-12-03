import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SuccessResponseSchema,
  MonitorCreateRequestSchema,
  MonitorUpdateRequestSchema,
  MonitorResponseSchema,
  MonitorListResponseSchema,
  MonitorRunResponseSchema,
  MonitorCheckListResponseSchema,
  MonitorCheckDetailResponseSchema,
} from '../components'

export const monitorHandler = new Hono()
  .get(
    '/monitor',
    describeRoute({
      summary: 'List monitors',
      operationId: 'listMonitors',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'List of monitors',
          content: { 'application/json': { schema: resolver(MonitorListResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitor',
    describeRoute({
      summary: 'Create a monitor',
      operationId: 'createMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor created',
          content: { 'application/json': { schema: resolver(MonitorResponseSchema) } },
        },
        '400': { description: 'Invalid monitor request' },
      },
    }),
    validator('json', MonitorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId',
    describeRoute({
      summary: 'Get a monitor',
      operationId: 'getMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor details',
          content: { 'application/json': { schema: resolver(MonitorResponseSchema) } },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator('param', type({ monitorId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitor/:monitorId',
    describeRoute({
      summary: 'Delete a monitor',
      operationId: 'deleteMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor deleted',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator('param', type({ monitorId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/monitor/:monitorId',
    describeRoute({
      summary: 'Update a monitor',
      operationId: 'updateMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor updated',
          content: { 'application/json': { schema: resolver(MonitorResponseSchema) } },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator('param', type({ monitorId: 'string.uuid' })),
    validator('json', MonitorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitor/:monitorId/run',
    describeRoute({
      summary: 'Run a monitor',
      operationId: 'runMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor check queued',
          content: { 'application/json': { schema: resolver(MonitorRunResponseSchema) } },
        },
        '409': { description: 'A monitor check is already running' },
      },
    }),
    validator('param', type({ monitorId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId/checks',
    describeRoute({
      summary: 'List monitor checks',
      operationId: 'listMonitorChecks',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor checks',
          content: { 'application/json': { schema: resolver(MonitorCheckListResponseSchema) } },
        },
      },
    }),
    validator('param', type({ monitorId: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'status?':
          "'queued' | 'running' | 'completed' | 'failed' | 'partial' | 'skipped_overlap' | 'skipped_no_credits'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId/checks/:checkId',
    describeRoute({
      summary: 'Get a monitor check',
      operationId: 'getMonitorCheck',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor check details',
          content: { 'application/json': { schema: resolver(MonitorCheckDetailResponseSchema) } },
        },
        '404': { description: 'Monitor check not found' },
      },
    }),
    validator('param', type({ monitorId: 'string.uuid', checkId: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'status?': "'same' | 'new' | 'changed' | 'removed' | 'error'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
