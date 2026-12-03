import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('json', UpdateTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
