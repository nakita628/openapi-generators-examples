import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateSearchMonitorParametersSchema,
  BatchMonitorsRequestSchema,
  UpdateSearchMonitorParametersSchema,
  CreateSearchMonitorResponseSchema,
  ListSearchMonitorsResponseSchema,
  SearchMonitorSchema,
  BatchMonitorsResponseSchema,
  TriggerSearchMonitorResponseSchema,
  ListSearchMonitorRunsResponseSchema,
  SearchMonitorRunSchema,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
  InternalServerErrorResponseResponse,
  NotFoundResponseResponse,
} from '../components'

export const monitorsHandler = new Hono()
  .get(
    '/monitors',
    describeRoute({
      operationId: 'listMonitors',
      summary: 'List monitors',
      description:
        'Lists all monitors for the authenticated team. Supports filtering by status and cursor-based pagination.',
      tags: ['Monitors'],
      responses: {
        '200': {
          description: 'A paginated list of monitors',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(ListSearchMonitorsResponseSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        status: z
          .enum(['active', 'paused', 'disabled'])
          .meta({ description: 'Filter monitors by status' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        name: z
          .string()
          .max(250)
          .meta({ description: 'Filter monitors by name (case-insensitive substring match)' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors',
    describeRoute({
      operationId: 'createMonitor',
      summary: 'Create a monitor',
      description:
        'Creates a Monitor that runs an Exa search on a schedule and sends new results to your webhook. Each run searches recent content and drops results that match what earlier runs already returned, so your webhook receives only new developments.\n\nThe response includes a `webhookSecret` for verifying webhook signatures. It is returned only once, so store it securely.',
      tags: ['Monitors'],
      responses: {
        '201': {
          description: 'The created monitor with webhook secret',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(CreateSearchMonitorResponseSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator('json', CreateSearchMonitorParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/batch',
    describeRoute({
      operationId: 'batchMonitors',
      summary: 'Batch action on monitors',
      description:
        'Deletes, pauses, or unpauses the monitors that match the filter. Deletion is permanent. `dry_run` defaults to `true`, so a request only previews the affected monitors unless you set it to `false`. Repeat the request until `has_more` is `false` to process all matches.',
      tags: ['Monitors'],
      responses: {
        '200': {
          description: 'Batch action result',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(BatchMonitorsResponseSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator('json', BatchMonitorsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id',
    describeRoute({
      operationId: 'getMonitor',
      summary: 'Get a monitor',
      description: 'Retrieves a single monitor by its ID.',
      tags: ['Monitors'],
      responses: {
        '200': {
          description: 'The monitor',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(SearchMonitorSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:id',
    describeRoute({
      operationId: 'deleteMonitor',
      summary: 'Delete a monitor',
      description: 'Deletes a monitor. This cannot be undone.',
      tags: ['Monitors'],
      responses: {
        '200': {
          description: 'The deleted monitor',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(SearchMonitorSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/monitors/:id',
    describeRoute({
      operationId: 'updateMonitor',
      summary: 'Update a monitor',
      description:
        'Updates an existing monitor. All fields are optional. For `search`, you can send a partial object containing only the fields you want to change. Set `trigger` to `null` to remove the schedule.',
      tags: ['Monitors'],
      responses: {
        '200': {
          description: 'The updated monitor',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(SearchMonitorSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    validator('json', UpdateSearchMonitorParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:id/trigger',
    describeRoute({
      operationId: 'triggerMonitor',
      summary: 'Trigger a monitor',
      description:
        'Triggers a run immediately, regardless of the schedule. Works for monitors with status `active` or `paused`.',
      tags: ['Monitors'],
      responses: {
        '200': {
          description: 'Whether the monitor was triggered',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(TriggerSearchMonitorResponseSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs',
    describeRoute({
      operationId: 'listRuns',
      summary: 'List runs',
      description:
        'Lists all runs for a monitor with cursor-based pagination. Runs are returned in reverse chronological order.',
      tags: ['Runs'],
      responses: {
        '200': {
          description: 'A paginated list of runs',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(ListSearchMonitorRunsResponseSchema) },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'The monitor ID' }) })),
    validator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs/:runId',
    describeRoute({
      operationId: 'getRun',
      summary: 'Get a run',
      description:
        'Retrieves a single run by its ID, including the full output if the run is completed.',
      tags: ['Runs'],
      responses: {
        '200': {
          description: 'The run',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(SearchMonitorRunSchema) } },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The monitor ID' }),
        runId: z.string().meta({ description: 'The run ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
