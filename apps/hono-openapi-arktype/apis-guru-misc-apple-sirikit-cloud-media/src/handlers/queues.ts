import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-applecloudextension-session-id': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-applecloudextension-retry-count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'user-agent': type('string')
          .and(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'accept-language': 'string',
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
      type({
        'x-applecloudextension-session-id': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-applecloudextension-retry-count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'user-agent': type('string')
          .and(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'accept-language': 'string',
      }),
    ),
    validator('json', UpdateActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
