import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
    validator('param', z.object({ monitorId: z.uuid() })),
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
    validator('param', z.object({ monitorId: z.uuid() })),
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
    validator('param', z.object({ monitorId: z.uuid() })),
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
    validator('param', z.object({ monitorId: z.uuid() })),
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
    validator('param', z.object({ monitorId: z.uuid() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        status: z
          .enum([
            'queued',
            'running',
            'completed',
            'failed',
            'partial',
            'skipped_overlap',
            'skipped_no_credits',
          ])
          .exactOptional(),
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
    validator('param', z.object({ monitorId: z.uuid(), checkId: z.uuid() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        status: z.enum(['same', 'new', 'changed', 'removed', 'error']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
