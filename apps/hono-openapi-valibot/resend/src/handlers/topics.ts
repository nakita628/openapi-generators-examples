import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateTopicOptionsSchema,
  CreateTopicResponseSuccessSchema,
  GetTopicResponseSuccessSchema,
  ListTopicsResponseSuccessSchema,
  UpdateTopicOptionsSchema,
  UpdateTopicResponseSuccessSchema,
  RemoveTopicResponseSuccessSchema,
} from '../components'

export const topicsHandler = new Hono()
  .get(
    '/topics',
    describeRoute({
      operationId: 'topics/list',
      tags: ['Topics'],
      summary: 'Retrieve a list of topics',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListTopicsResponseSuccessSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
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
    '/topics',
    describeRoute({
      operationId: 'topics/create',
      tags: ['Topics'],
      summary: 'Create a new topic',
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreateTopicResponseSuccessSchema) } },
        },
      },
    }),
    validator('json', CreateTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/get',
      tags: ['Topics'],
      summary: 'Retrieve a single topic',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetTopicResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/remove',
      tags: ['Topics'],
      summary: 'Remove an existing topic',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RemoveTopicResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/update',
      tags: ['Topics'],
      summary: 'Update an existing topic',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateTopicResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', UpdateTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
