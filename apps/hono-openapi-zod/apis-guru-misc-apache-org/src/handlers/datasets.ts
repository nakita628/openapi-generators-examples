import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DatasetSchema,
  DatasetCollectionSchema,
  DatasetEventCollectionSchema,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    describeRoute({
      operationId: 'get_datasets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List datasets',
      tags: ['Dataset'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        uri_pattern: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/events',
    describeRoute({
      description: 'Get dataset events',
      operationId: 'get_dataset_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetEventCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get dataset events',
      tags: ['Dataset'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        dataset_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        source_dag_id: z.string().exactOptional(),
        source_task_id: z.string().exactOptional(),
        source_run_id: z.string().exactOptional(),
        source_map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:uri',
    describeRoute({
      description: 'Get a dataset by uri.',
      operationId: 'get_dataset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a dataset',
      tags: ['Dataset'],
    }),
    validator('param', z.object({ uri: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
