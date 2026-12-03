import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ConcurrentModificationExceptionSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  EventBusNameOrArnSchema,
  IntegerSchema,
  InternalExceptionSchema,
  ManagedRuleExceptionSchema,
  RemoveTargetsRequestSchema,
  RemoveTargetsResponseSchema,
  RemoveTargetsResultEntrySchema,
  RemoveTargetsResultEntryListSchema,
  ResourceNotFoundExceptionSchema,
  RuleNameSchema,
  TargetIdSchema,
  TargetIdListSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsRemovetargetsModel } from './model'

export const xAmzTargetAwseventsRemovetargets = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    EventBusNameOrArn: EventBusNameOrArnSchema,
    Integer: IntegerSchema,
    InternalException: InternalExceptionSchema,
    ManagedRuleException: ManagedRuleExceptionSchema,
    RemoveTargetsRequest: RemoveTargetsRequestSchema,
    RemoveTargetsResponse: RemoveTargetsResponseSchema,
    RemoveTargetsResultEntry: RemoveTargetsResultEntrySchema,
    RemoveTargetsResultEntryList: RemoveTargetsResultEntryListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RuleName: RuleNameSchema,
    TargetId: TargetIdSchema,
    TargetIdList: TargetIdListSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.RemoveTargets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsRemovetargetsModel.RemoveTargetsHeaders,
    body: 'RemoveTargetsRequest',
    response: {
      200: 'RemoveTargetsResponse',
      480: 'ResourceNotFoundException',
      481: 'ConcurrentModificationException',
      482: 'ManagedRuleException',
      483: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "<p>Removes the specified targets from the specified rule. When the rule is triggered, those targets are no longer be invoked.</p> <note> <p>A successful execution of <code>RemoveTargets</code> doesn't guarantee all targets are removed from the rule, it means that the target(s) listed in the request are removed.</p> </note> <p>When you remove a target, when the associated rule triggers, removed targets might continue to be invoked. Allow a short period of time for changes to take effect.</p> <p>This action can partially fail if too many requests are made at the same time. If that happens, <code>FailedEntryCount</code> is non-zero in the response and each entry in <code>FailedEntries</code> provides the ID of the failed target and the error code.</p>",
      operationId: 'RemoveTargets',
    },
  })
