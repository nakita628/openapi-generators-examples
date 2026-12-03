import { Elysia } from 'elysia'
import {
  ListResourcesForWebACLRequestSchema,
  ListResourcesForWebACLResponseSchema,
  ResourceArnSchema,
  ResourceArnsSchema,
  ResourceTypeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListresourcesforwebaclModel } from './model'

export const xAmzTargetAwswaf20190729Listresourcesforwebacl = new Elysia()
  .model({
    ListResourcesForWebACLRequest: ListResourcesForWebACLRequestSchema,
    ListResourcesForWebACLResponse: ListResourcesForWebACLResponseSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArns: ResourceArnsSchema,
    ResourceType: ResourceTypeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729ListresourcesforwebaclModel.ListResourcesForWebACLHeaders,
    body: 'ListResourcesForWebACLRequest',
    response: {
      200: 'ListResourcesForWebACLResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFNonexistentItemException',
      482: 'WAFInvalidParameterException',
      483: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves an array of the Amazon Resource Names (ARNs) for the regional resources that are associated with the specified web ACL. If you want the list of Amazon CloudFront resources, use the CloudFront call <code>ListDistributionsByWebACLId</code>. ',
      operationId: 'ListResourcesForWebACL',
    },
  })
