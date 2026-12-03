import { Elysia, t } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  EnableRuleRequestSchema,
  EventBusNameOrArnSchema,
  InternalExceptionSchema,
  ManagedRuleExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RuleNameSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsEnableruleModel } from './model'

export const xAmzTargetAwseventsEnablerule = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EnableRuleRequest: EnableRuleRequestSchema,
    EventBusNameOrArn: EventBusNameOrArnSchema,
    InternalException: InternalExceptionSchema,
    ManagedRuleException: ManagedRuleExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RuleName: RuleNameSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.EnableRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsEnableruleModel.EnableRuleHeaders,
    body: 'EnableRuleRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ConcurrentModificationException',
      482: 'ManagedRuleException',
      483: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Enables the specified rule. If the rule does not exist, the operation fails.</p> <p>When you enable a rule, incoming events might not immediately start matching to a newly enabled rule. Allow a short period of time for changes to take effect.</p>',
      operationId: 'EnableRule',
    },
  })
