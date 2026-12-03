import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateSuppressionOptionsSchema,
  CreateSuppressionResponseSuccessSchema,
  BatchAddSuppressionsOptionsSchema,
  BatchAddSuppressionsResponseSuccessSchema,
  BatchRemoveSuppressionsOptionsSchema,
  BatchRemoveSuppressionsResponseSuccessSchema,
  RemoveSuppressionResponseSuccessSchema,
  GetSuppressionResponseSuccessSchema,
  ListSuppressionsResponseSuccessSchema,
} from '../components'

export const suppressionsHandler = new Hono()
  .get(
    '/suppressions',
    describeRoute({
      operationId: 'suppressions/list',
      tags: ['Suppressions'],
      summary: 'Retrieve a list of suppressions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListSuppressionsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        origin: z.enum(['bounce', 'complaint', 'manual']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions',
    describeRoute({
      operationId: 'suppressions/add',
      tags: ['Suppressions'],
      summary: 'Create a suppression',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(CreateSuppressionResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('json', CreateSuppressionOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions/batch/add',
    describeRoute({
      operationId: 'suppressions/batch-add',
      tags: ['Suppressions'],
      summary: 'Add up to 100 suppressions at once',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(BatchAddSuppressionsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('json', BatchAddSuppressionsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions/batch/remove',
    describeRoute({
      operationId: 'suppressions/batch-remove',
      tags: ['Suppressions'],
      summary: 'Remove up to 100 suppressions at once',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(BatchRemoveSuppressionsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('json', BatchRemoveSuppressionsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppressions/:suppression',
    describeRoute({
      operationId: 'suppressions/get',
      tags: ['Suppressions'],
      summary: 'Retrieve a single suppression by ID or email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(GetSuppressionResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ suppression: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppressions/:suppression',
    describeRoute({
      operationId: 'suppressions/remove',
      tags: ['Suppressions'],
      summary: 'Remove a single suppression by ID or email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RemoveSuppressionResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ suppression: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
