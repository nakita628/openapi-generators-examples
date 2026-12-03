import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSEvents.ListReplays'),
    }),
  ),
  validator('json', ListReplaysRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
