import { Elysia } from 'elysia'
import {
  GetWebACLForResourceRequestSchema,
  GetWebACLForResourceResponseSchema,
  ResourceArnSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFUnavailableEntityExceptionSchema,
  WebACLSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetwebaclforresourceModel } from './model'

export const xAmzTargetAwswafRegional20161128Getwebaclforresource = new Elysia()
  .model({
    GetWebACLForResourceRequest: GetWebACLForResourceRequestSchema,
    GetWebACLForResourceResponse: GetWebACLForResourceResponseSchema,
    ResourceArn: ResourceArnSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFUnavailableEntityException: WAFUnavailableEntityExceptionSchema,
    WebACLSummary: WebACLSummarySchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetWebACLForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetwebaclforresourceModel.GetWebACLForResourceHeaders,
    body: 'GetWebACLForResourceRequest',
    response: {
      200: 'GetWebACLForResourceResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
      483: 'WAFInvalidParameterException',
      484: 'WAFUnavailableEntityException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic Regional</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the web ACL for the specified resource, either an application load balancer or Amazon API Gateway stage.</p>',
      operationId: 'GetWebACLForResource',
    },
  })
