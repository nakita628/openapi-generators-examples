import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
  EdgejobsEdgeJobFileResponseSchema,
  EdgejobsEdgeJobUpdatePayloadSchema,
  EdgejobsFileResponseSchema,
  EdgejobsTaskContainerSchema,
  PortainerEdgeGroupSchema,
  PortainerEdgeJobSchema,
} from '../components'

export const edgeJobsHandler = new Hono()
  .get(
    '/edge_jobs',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobList',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(PortainerEdgeJobSchema)) } },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Fetch EdgeJobs list',
      tags: ['edge_jobs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_jobs/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobInspect',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerEdgeJobSchema) } },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect an EdgeJob',
      tags: ['edge_jobs'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge_jobs/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerEdgeJobSchema) } },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update an EdgeJob',
      tags: ['edge_jobs'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', EdgejobsEdgeJobUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge_jobs/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobDelete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Delete an EdgeJob',
      tags: ['edge_jobs'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_jobs/:id/file',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobFile',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EdgejobsEdgeJobFileResponseSchema) } },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Fetch a file of an EdgeJob',
      tags: ['edge_jobs'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_jobs/:id/tasks',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobTasksList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.array(EdgejobsTaskContainerSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Fetch the list of tasks on an EdgeJob',
      tags: ['edge_jobs'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_jobs/:id/tasks/:taskID/logs',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobTaskLogsInspect',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EdgejobsFileResponseSchema) } },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Fetch the log for a specifc task on an EdgeJob',
      tags: ['edge_jobs'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        taskID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_jobs/:id/tasks/:taskID/logs',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobTasksCollect',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Collect the log for a specifc task on an EdgeJob',
      tags: ['edge_jobs'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        taskID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge_jobs/:id/tasks/:taskID/logs',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobTasksClear',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Clear the log for a specifc task on an EdgeJob',
      tags: ['edge_jobs'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        taskID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_jobs/create/file',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobCreateFile',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerEdgeGroupSchema) } },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeJob from a file',
      tags: ['edge_jobs'],
    }),
    validator(
      'form',
      z.object({
        file: z.file().meta({ description: 'Content of the Stack file' }),
        Name: z.string().meta({ description: 'Name of the stack' }),
        CronExpression: z.string().meta({ description: 'A cron expression to schedule this job' }),
        EdgeGroups: z.string().meta({ description: 'JSON stringified array of Edge Groups ids' }),
        Endpoints: z.string().meta({ description: 'JSON stringified array of Environment ids' }),
        Recurring: z.stringbool().meta({ description: 'If recurring' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_jobs/create/string',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobCreateString',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerEdgeGroupSchema) } },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeJob from a text',
      tags: ['edge_jobs'],
    }),
    validator('json', EdgejobsEdgeJobCreateFromFileContentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
