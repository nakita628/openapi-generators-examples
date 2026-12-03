import { Elysia } from 'elysia'
import {
  DisassociateWebACLRequestSchema,
  DisassociateWebACLResponseSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128DisassociatewebaclModel } from './model'

export const xAmzTargetAwswafRegional20161128Disassociatewebacl = new Elysia()
  .model({
    DisassociateWebACLRequest: DisassociateWebACLRequestSchema,
    DisassociateWebACLResponse: DisassociateWebACLResponseSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.DisassociateWebACL', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128DisassociatewebaclModel.DisassociateWebACLHeaders,
    body: 'DisassociateWebACLRequest',
    response: {
      200: 'DisassociateWebACLResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFInvalidParameterException',
      483: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic Regional</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Removes a web ACL from the specified resource, either an application load balancer or Amazon API Gateway stage.</p>',
      operationId: 'DisassociateWebACL',
    },
  })
