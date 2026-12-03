import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PlayMediaRequestSchema,
  QueueSchema,
  UpdateActivityRequestSchema,
  UpdateActivityResponseSchema,
} from '../components'

export const queuesHandler = new Hono()
  .post(
    '/queues/playMedia',
    describeRoute({
      operationId: 'playMediaOnQueue',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QueueSchema) } },
          description: '',
        },
        '204': { description: '' },
        '401': { description: '' },
        '410': { description: '' },
      },
      summary: 'playMedia',
      tags: ['queues'],
    }),
    validator(
      'header',
      v.object({
        'x-applecloudextension-session-id': v.pipe(
          v.string(),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        'x-applecloudextension-retry-count': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        'user-agent': v.pipe(
          v.string(),
          v.regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
          v.maxCodePoints(250),
        ),
        'accept-language': v.string(),
      }),
    ),
    validator('json', PlayMediaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/updateActivity',
    describeRoute({
      operationId: 'updateActivityOnQueue',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UpdateActivityResponseSchema) } },
          description: '',
        },
        '204': { description: '' },
        '401': { description: '' },
        '404': { description: '' },
        '410': { description: '' },
      },
      summary: 'updateActivity',
      tags: ['queues'],
    }),
    validator(
      'header',
      v.object({
        'x-applecloudextension-session-id': v.pipe(
          v.string(),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        'x-applecloudextension-retry-count': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        'user-agent': v.pipe(
          v.string(),
          v.regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
          v.maxCodePoints(250),
        ),
        'accept-language': v.string(),
      }),
    ),
    validator('json', UpdateActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
