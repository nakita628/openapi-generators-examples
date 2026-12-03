import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConnectErrorSchema,
  PushV1PushRequestSchema,
  PushV1PushResponseSchema,
} from '../components'

export const pushV1PusherServiceHandler = new Hono().post(
  '/push.v1.PusherService/Push',
  describeRoute({
    tags: ['scope/public', 'push.v1.PusherService'],
    summary: 'Push',
    operationId: 'push.v1.PusherService.Push',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PushV1PushResponseSchema) } },
      },
      default: {
        description: 'Error',
        content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    }),
  ),
  validator('json', PushV1PushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
