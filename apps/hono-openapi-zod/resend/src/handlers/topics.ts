import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', UpdateTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
