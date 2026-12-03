import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidEventPatternExceptionSchema,
  TestEventPatternResponseSchema,
  TestEventPatternRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsTestEventPatternHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.TestEventPattern',
  describeRoute({
    operationId: 'TestEventPattern',
    description:
      '<p>Tests whether the specified event pattern matches the provided event.</p> <p>Most services in Amazon Web Services treat : or / as the same character in Amazon Resource Names (ARNs). However, EventBridge uses an exact match in event patterns and rules. Be sure to use the correct ARN characters when creating event patterns so that they match the ARN syntax in the event you want to match.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TestEventPatternResponseSchema) } },
      },
      '480': {
        description: 'InvalidEventPatternException',
        content: { 'application/json': { schema: resolver(InvalidEventPatternExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('AWSEvents.TestEventPattern'),
    }),
  ),
  validator('json', TestEventPatternRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
