import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FlowsSchema,
  MetadataSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const flowsHandler = new Hono()
  .get(
    '/flows',
    describeRoute({
      summary: 'List Flows',
      description: 'Get all flows.',
      operationId: 'getFlows',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(FlowsSchema).exactOptional(),
                  meta: MetadataSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Flows'],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows',
    describeRoute({
      summary: 'Create a Flow',
      description: 'Create a new flow.',
      operationId: 'createFlow',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: FlowsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Flows'],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.union([FlowsSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows',
    describeRoute({
      summary: 'Delete Multiple Flows',
      description: 'Delete multiple existing flows.',
      tags: ['Flows'],
      operationId: 'deleteFlows',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows',
    describeRoute({
      summary: 'Update Multiple Flows',
      description: 'Update multiple flows at the same time.',
      tags: ['Flows'],
      operationId: 'updateFlows',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(FlowsSchema).exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        data: z.union([FlowsSchema]).exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/:id',
    describeRoute({
      summary: 'Retrieve a Flow',
      description: 'Retrieve a single flow by unique identifier.',
      operationId: 'getFlow',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: FlowsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Flows'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/:id',
    describeRoute({
      summary: 'Delete a Flow',
      description: 'Delete an existing flow',
      operationId: 'deleteFlow',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Flows'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/:id',
    describeRoute({
      summary: 'Update a Flow',
      description: 'Update an existing flow',
      operationId: 'updateFlow',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: FlowsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Flows'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.union([FlowsSchema])),
    (c) => { throw new Error('Not implemented') },
  )
