import { Elysia } from 'elysia'
import {
  AssociateWebACLRequestSchema,
  AssociateWebACLResponseSchema,
  ResourceArnSchema,
  ResourceIdSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFUnavailableEntityExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128AssociatewebaclModel } from './model'

export const xAmzTargetAwswafRegional20161128Associatewebacl = new Elysia()
  .model({
    AssociateWebACLRequest: AssociateWebACLRequestSchema,
    AssociateWebACLResponse: AssociateWebACLResponseSchema,
    ResourceArn: ResourceArnSchema,
    ResourceId: ResourceIdSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFUnavailableEntityException: WAFUnavailableEntityExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.AssociateWebACL', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128AssociatewebaclModel.AssociateWebACLHeaders,
    body: 'AssociateWebACLRequest',
    response: {
      200: 'AssociateWebACLResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFInvalidParameterException',
      483: 'WAFNonexistentItemException',
      484: 'WAFUnavailableEntityException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic Regional</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Associates a web ACL with a resource, either an application load balancer or Amazon API Gateway stage.</p>',
      operationId: 'AssociateWebACL',
    },
  })
