import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          origin: v.picklist(['bounce', 'complaint', 'manual']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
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
    validator('param', v.object({ suppression: v.string() })),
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
    validator('param', v.object({ suppression: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
