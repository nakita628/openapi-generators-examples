import { Elysia } from 'elysia'
import {
  DeleteFirewallManagerRuleGroupsRequestSchema,
  DeleteFirewallManagerRuleGroupsResponseSchema,
  LockTokenSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729DeletefirewallmanagerrulegroupsModel } from './model'

export const xAmzTargetAwswaf20190729Deletefirewallmanagerrulegroups = new Elysia()
  .model({
    DeleteFirewallManagerRuleGroupsRequest: DeleteFirewallManagerRuleGroupsRequestSchema,
    DeleteFirewallManagerRuleGroupsResponse: DeleteFirewallManagerRuleGroupsResponseSchema,
    LockToken: LockTokenSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFOptimisticLockException: WAFOptimisticLockExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswaf20190729DeletefirewallmanagerrulegroupsModel.DeleteFirewallManagerRuleGroupsHeaders,
      body: 'DeleteFirewallManagerRuleGroupsRequest',
      response: {
        200: 'DeleteFirewallManagerRuleGroupsResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFInvalidParameterException',
        482: 'WAFNonexistentItemException',
        483: 'WAFOptimisticLockException',
        484: 'WAFInvalidOperationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes all rule groups that are managed by Firewall Manager for the specified web ACL. </p> <p>You can only use this if <code>ManagedByFirewallManager</code> is false in the specified <a>WebACL</a>. </p>',
        operationId: 'DeleteFirewallManagerRuleGroups',
      },
    },
  )
