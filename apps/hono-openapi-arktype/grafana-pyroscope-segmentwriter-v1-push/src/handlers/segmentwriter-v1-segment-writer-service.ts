import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConnectErrorSchema,
  SegmentwriterV1PushRequestSchema,
  SegmentwriterV1PushResponseSchema,
} from '../components'

export const segmentwriterV1SegmentWriterServiceHandler = new Hono().post(
  '/segmentwriter.v1.SegmentWriterService/Push',
  describeRoute({
    tags: ['segmentwriter.v1.SegmentWriterService'],
    summary: 'Push',
    operationId: 'segmentwriter.v1.SegmentWriterService.Push',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SegmentwriterV1PushResponseSchema) } },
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
  validator('json', SegmentwriterV1PushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
