import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'connect-protocol-version': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        v.description('Define the version of the Connect protocol'),
      ),
      'connect-timeout-ms': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Define the timeout, in ms'),
        ),
      ),
    }),
  ),
  validator('json', PushV1PushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
