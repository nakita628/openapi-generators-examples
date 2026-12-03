import { Elysia } from 'elysia'
import {
  EventBusNameOrArnSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListRuleNamesByTargetRequestSchema,
  ListRuleNamesByTargetResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  RuleNameSchema,
  RuleNameListSchema,
  TargetArnSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListrulenamesbytargetModel } from './model'

export const xAmzTargetAwseventsListrulenamesbytarget = new Elysia()
  .model({
    EventBusNameOrArn: EventBusNameOrArnSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListRuleNamesByTargetRequest: ListRuleNamesByTargetRequestSchema,
    ListRuleNamesByTargetResponse: ListRuleNamesByTargetResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RuleName: RuleNameSchema,
    RuleNameList: RuleNameListSchema,
    TargetArn: TargetArnSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListRuleNamesByTarget', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListrulenamesbytargetModel.ListRuleNamesByTargetHeaders,
    body: 'ListRuleNamesByTargetRequest',
    response: {
      200: 'ListRuleNamesByTargetResponse',
      480: 'InternalException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Lists the rules for the specified target. You can see which of the rules in Amazon EventBridge can invoke a specific target in your account.',
      operationId: 'ListRuleNamesByTarget',
    },
  })
