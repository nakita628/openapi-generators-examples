import { Elysia } from 'elysia'
import {
  EventBusNameSchema,
  EventBusNameOrArnSchema,
  EventPatternSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListRulesRequestSchema,
  ListRulesResponseSchema,
  ManagedBySchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  RuleSchema,
  RuleArnSchema,
  RuleDescriptionSchema,
  RuleNameSchema,
  RuleResponseListSchema,
  RuleStateSchema,
  ScheduleExpressionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListrulesModel } from './model'

export const xAmzTargetAwseventsListrules = new Elysia()
  .model({
    EventBusName: EventBusNameSchema,
    EventBusNameOrArn: EventBusNameOrArnSchema,
    EventPattern: EventPatternSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListRulesRequest: ListRulesRequestSchema,
    ListRulesResponse: ListRulesResponseSchema,
    ManagedBy: ManagedBySchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    Rule: RuleSchema,
    RuleArn: RuleArnSchema,
    RuleDescription: RuleDescriptionSchema,
    RuleName: RuleNameSchema,
    RuleResponseList: RuleResponseListSchema,
    RuleState: RuleStateSchema,
    ScheduleExpression: ScheduleExpressionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListRules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListrulesModel.ListRulesHeaders,
    body: 'ListRulesRequest',
    response: {
      200: 'ListRulesResponse',
      480: 'InternalException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists your Amazon EventBridge rules. You can either list all the rules or you can provide a prefix to match to the rule names.</p> <p>ListRules does not list the targets of a rule. To see the targets associated with a rule, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ListTargetsByRule.html">ListTargetsByRule</a>.</p>',
      operationId: 'ListRules',
    },
  })
