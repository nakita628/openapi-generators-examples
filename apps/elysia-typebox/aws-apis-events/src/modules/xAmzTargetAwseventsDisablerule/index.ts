import { Elysia, t } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DisableRuleRequestSchema,
  EventBusNameOrArnSchema,
  InternalExceptionSchema,
  ManagedRuleExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RuleNameSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDisableruleModel } from './model'

export const xAmzTargetAwseventsDisablerule = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DisableRuleRequest: DisableRuleRequestSchema,
    EventBusNameOrArn: EventBusNameOrArnSchema,
    InternalException: InternalExceptionSchema,
    ManagedRuleException: ManagedRuleExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RuleName: RuleNameSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DisableRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDisableruleModel.DisableRuleHeaders,
    body: 'DisableRuleRequest',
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
        "<p>Disables the specified rule. A disabled rule won't match any events, and won't self-trigger if it has a schedule expression.</p> <p>When you disable a rule, incoming events might continue to match to the disabled rule. Allow a short period of time for changes to take effect.</p>",
      operationId: 'DisableRule',
    },
  })
