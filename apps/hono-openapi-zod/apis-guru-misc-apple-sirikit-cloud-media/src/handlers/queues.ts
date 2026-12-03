import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-applecloudextension-session-id': z.string().min(1).max(128),
        'x-applecloudextension-retry-count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        'user-agent': z
          .string()
          .regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .max(250),
        'accept-language': z.string(),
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
      z.object({
        'x-applecloudextension-session-id': z.string().min(1).max(128),
        'x-applecloudextension-retry-count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        'user-agent': z
          .string()
          .regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .max(250),
        'accept-language': z.string(),
      }),
    ),
    validator('json', UpdateActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
