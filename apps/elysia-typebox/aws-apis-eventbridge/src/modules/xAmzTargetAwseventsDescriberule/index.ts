import { Elysia } from 'elysia'
import {
  CreatedBySchema,
  DescribeRuleRequestSchema,
  DescribeRuleResponseSchema,
  EventBusNameSchema,
  EventBusNameOrArnSchema,
  EventPatternSchema,
  InternalExceptionSchema,
  ManagedBySchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  RuleArnSchema,
  RuleDescriptionSchema,
  RuleNameSchema,
  RuleStateSchema,
  ScheduleExpressionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDescriberuleModel } from './model'

export const xAmzTargetAwseventsDescriberule = new Elysia()
  .model({
    CreatedBy: CreatedBySchema,
    DescribeRuleRequest: DescribeRuleRequestSchema,
    DescribeRuleResponse: DescribeRuleResponseSchema,
    EventBusName: EventBusNameSchema,
    EventBusNameOrArn: EventBusNameOrArnSchema,
    EventPattern: EventPatternSchema,
    InternalException: InternalExceptionSchema,
    ManagedBy: ManagedBySchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    RuleArn: RuleArnSchema,
    RuleDescription: RuleDescriptionSchema,
    RuleName: RuleNameSchema,
    RuleState: RuleStateSchema,
    ScheduleExpression: ScheduleExpressionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DescribeRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDescriberuleModel.DescribeRuleHeaders,
    body: 'DescribeRuleRequest',
    response: {
      200: 'DescribeRuleResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified rule.</p> <p>DescribeRule does not list the targets of a rule. To see the targets associated with a rule, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ListTargetsByRule.html">ListTargetsByRule</a>.</p>',
      operationId: 'DescribeRule',
    },
  })
