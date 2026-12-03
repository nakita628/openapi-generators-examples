import { Elysia } from 'elysia'
import {
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceArnSchema,
  TagSchema,
  TagInfoForResourceSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  WAFBadRequestExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListtagsforresourceModel } from './model'

export const xAmzTargetAwswafRegional20161128Listtagsforresource = new Elysia()
  .model({
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceArn: ResourceArnSchema,
    Tag: TagSchema,
    TagInfoForResource: TagInfoForResourceSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    WAFBadRequestException: WAFBadRequestExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFTagOperationException: WAFTagOperationExceptionSchema,
    WAFTagOperationInternalErrorException: WAFTagOperationInternalErrorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFBadRequestException',
      484: 'WAFTagOperationException',
      485: 'WAFTagOperationInternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Retrieves the tags associated with the specified AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.</p> <p>Tagging is only available through the API, SDKs, and CLI. You can\'t manage or view tags through the AWS WAF Classic console. You can tag the AWS resources that you manage through AWS WAF Classic: web ACLs, rule groups, and rules. </p>',
      operationId: 'ListTagsForResource',
    },
  })
