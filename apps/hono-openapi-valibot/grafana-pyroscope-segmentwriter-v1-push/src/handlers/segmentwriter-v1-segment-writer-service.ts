import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('json', SegmentwriterV1PushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
