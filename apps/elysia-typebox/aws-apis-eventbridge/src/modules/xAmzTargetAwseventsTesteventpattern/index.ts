import { Elysia } from 'elysia'
import {
  BooleanSchema,
  EventPatternSchema,
  InternalExceptionSchema,
  InvalidEventPatternExceptionSchema,
  StringSchema,
  TestEventPatternRequestSchema,
  TestEventPatternResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsTesteventpatternModel } from './model'

export const xAmzTargetAwseventsTesteventpattern = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EventPattern: EventPatternSchema,
    InternalException: InternalExceptionSchema,
    InvalidEventPatternException: InvalidEventPatternExceptionSchema,
    String: StringSchema,
    TestEventPatternRequest: TestEventPatternRequestSchema,
    TestEventPatternResponse: TestEventPatternResponseSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.TestEventPattern', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsTesteventpatternModel.TestEventPatternHeaders,
    body: 'TestEventPatternRequest',
    response: {
      200: 'TestEventPatternResponse',
      480: 'InvalidEventPatternException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Tests whether the specified event pattern matches the provided event.</p> <p>Most services in Amazon Web Services treat : or / as the same character in Amazon Resource Names (ARNs). However, EventBridge uses an exact match in event patterns and rules. Be sure to use the correct ARN characters when creating event patterns so that they match the ARN syntax in the event you want to match.</p>',
      operationId: 'TestEventPattern',
    },
  })
