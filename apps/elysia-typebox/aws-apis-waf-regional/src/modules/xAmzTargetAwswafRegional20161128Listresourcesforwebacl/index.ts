import { Elysia } from 'elysia'
import {
  ListResourcesForWebACLRequestSchema,
  ListResourcesForWebACLResponseSchema,
  ResourceArnSchema,
  ResourceArnsSchema,
  ResourceIdSchema,
  ResourceTypeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListresourcesforwebaclModel } from './model'

export const xAmzTargetAwswafRegional20161128Listresourcesforwebacl = new Elysia()
  .model({
    ListResourcesForWebACLRequest: ListResourcesForWebACLRequestSchema,
    ListResourcesForWebACLResponse: ListResourcesForWebACLResponseSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArns: ResourceArnsSchema,
    ResourceId: ResourceIdSchema,
    ResourceType: ResourceTypeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.ListResourcesForWebACL',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128ListresourcesforwebaclModel.ListResourcesForWebACLHeaders,
      body: 'ListResourcesForWebACLRequest',
      response: {
        200: 'ListResourcesForWebACLResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFInvalidAccountException',
        482: 'WAFNonexistentItemException',
        483: 'WAFInvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This is <b>AWS WAF Classic Regional</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of resources associated with the specified web ACL.</p>',
        operationId: 'ListResourcesForWebACL',
      },
    },
  )
