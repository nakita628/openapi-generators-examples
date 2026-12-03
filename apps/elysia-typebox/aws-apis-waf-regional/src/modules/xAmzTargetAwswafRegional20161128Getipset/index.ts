import { Elysia } from 'elysia'
import {
  GetIPSetRequestSchema,
  GetIPSetResponseSchema,
  IPSetSchema,
  IPSetDescriptorSchema,
  IPSetDescriptorTypeSchema,
  IPSetDescriptorValueSchema,
  IPSetDescriptorsSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetipsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Getipset = new Elysia()
  .model({
    GetIPSetRequest: GetIPSetRequestSchema,
    GetIPSetResponse: GetIPSetResponseSchema,
    IPSet: IPSetSchema,
    IPSetDescriptor: IPSetDescriptorSchema,
    IPSetDescriptorType: IPSetDescriptorTypeSchema,
    IPSetDescriptorValue: IPSetDescriptorValueSchema,
    IPSetDescriptors: IPSetDescriptorsSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetIPSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetipsetModel.GetIPSetHeaders,
    body: 'GetIPSetRequest',
    response: {
      200: 'GetIPSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>IPSet</a> that is specified by <code>IPSetId</code>.</p>',
      operationId: 'GetIPSet',
    },
  })
