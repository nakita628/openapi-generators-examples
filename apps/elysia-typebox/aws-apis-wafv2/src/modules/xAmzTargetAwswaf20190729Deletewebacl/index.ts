import { Elysia } from 'elysia'
import {
  DeleteWebACLRequestSchema,
  DeleteWebACLResponseSchema,
  EntityIdSchema,
  EntityNameSchema,
  LockTokenSchema,
  ScopeSchema,
  WAFAssociatedItemExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729DeletewebaclModel } from './model'

export const xAmzTargetAwswaf20190729Deletewebacl = new Elysia()
  .model({
    DeleteWebACLRequest: DeleteWebACLRequestSchema,
    DeleteWebACLResponse: DeleteWebACLResponseSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    LockToken: LockTokenSchema,
    Scope: ScopeSchema,
    WAFAssociatedItemException: WAFAssociatedItemExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFOptimisticLockException: WAFOptimisticLockExceptionSchema,
    WAFTagOperationException: WAFTagOperationExceptionSchema,
    WAFTagOperationInternalErrorException: WAFTagOperationInternalErrorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.DeleteWebACL', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729DeletewebaclModel.DeleteWebACLHeaders,
    body: 'DeleteWebACLRequest',
    response: {
      200: 'DeleteWebACLResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFOptimisticLockException',
      484: 'WAFAssociatedItemException',
      485: 'WAFTagOperationException',
      486: 'WAFTagOperationInternalErrorException',
      487: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified <a>WebACL</a>. </p> <p>You can only use this if <code>ManagedByFirewallManager</code> is false in the specified <a>WebACL</a>. </p> <note> <p>Before deleting any web ACL, first disassociate it from all resources.</p> <ul> <li> <p>To retrieve a list of the resources that are associated with a web ACL, use the following calls:</p> <ul> <li> <p>For regional resources, call <a>ListResourcesForWebACL</a>.</p> </li> <li> <p>For Amazon CloudFront distributions, use the CloudFront call <code>ListDistributionsByWebACLId</code>. For information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_ListDistributionsByWebACLId.html">ListDistributionsByWebACLId</a> in the <i>Amazon CloudFront API Reference</i>. </p> </li> </ul> </li> <li> <p>To disassociate a resource from a web ACL, use the following calls:</p> <ul> <li> <p>For regional resources, call <a>DisassociateWebACL</a>.</p> </li> <li> <p>For Amazon CloudFront distributions, provide an empty web ACL ID in the CloudFront call <code>UpdateDistribution</code>. For information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_UpdateDistribution.html">UpdateDistribution</a> in the <i>Amazon CloudFront API Reference</i>. </p> </li> </ul> </li> </ul> </note>',
      operationId: 'DeleteWebACL',
    },
  })
