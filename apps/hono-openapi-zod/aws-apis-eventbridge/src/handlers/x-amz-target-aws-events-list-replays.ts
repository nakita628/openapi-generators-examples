import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  ListReplaysResponseSchema,
  ListReplaysRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListReplaysHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListReplays',
  describeRoute({
    operationId: 'ListReplays',
    description:
      'Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListReplaysResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEvents.ListReplays'),
    }),
  ),
  validator('json', ListReplaysRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
