import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  ConcurrentModificationExceptionSchema,
  DeleteRuleRequestSchema,
  EventBusNameOrArnSchema,
  InternalExceptionSchema,
  ManagedRuleExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RuleNameSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeleteruleModel } from './model'

export const xAmzTargetAwseventsDeleterule = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteRuleRequest: DeleteRuleRequestSchema,
    EventBusNameOrArn: EventBusNameOrArnSchema,
    InternalException: InternalExceptionSchema,
    ManagedRuleException: ManagedRuleExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RuleName: RuleNameSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeleteRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeleteruleModel.DeleteRuleHeaders,
    body: 'DeleteRuleRequest',
    response: {
      200: t.Void(),
      480: 'ConcurrentModificationException',
      481: 'ManagedRuleException',
      482: 'InternalException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified rule.</p> <p>Before you can delete the rule, you must remove all targets, using <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_RemoveTargets.html">RemoveTargets</a>.</p> <p>When you delete a rule, incoming events might continue to match to the deleted rule. Allow a short period of time for changes to take effect.</p> <p>If you call delete rule multiple times for the same rule, all calls will succeed. When you call delete rule for a non-existent custom eventbus, <code>ResourceNotFoundException</code> is returned.</p> <p>Managed rules are rules created and managed by another Amazon Web Services service on your behalf. These rules are created by those other Amazon Web Services services to support functionality in those services. You can delete these rules using the <code>Force</code> option, but you should do so only if you are sure the other service is not still using that rule.</p>',
      operationId: 'DeleteRule',
    },
  })
