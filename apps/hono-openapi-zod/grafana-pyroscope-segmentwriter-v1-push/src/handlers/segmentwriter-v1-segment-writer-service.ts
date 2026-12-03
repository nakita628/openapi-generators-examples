import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'connect-protocol-version': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.literal(1),
        )
        .meta({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Define the timeout, in ms' })
        .exactOptional(),
    }),
  ),
  validator('json', SegmentwriterV1PushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
