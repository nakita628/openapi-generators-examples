import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
    validator(
      'param',
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        status: v.optional(
          v.picklist([
            'queued',
            'running',
            'completed',
            'failed',
            'partial',
            'skipped_overlap',
            'skipped_no_credits',
          ]),
        ),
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
    validator(
      'param',
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        checkId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        status: v.optional(v.picklist(['same', 'new', 'changed', 'removed', 'error'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
