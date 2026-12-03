import { Elysia } from 'elysia'
import {
  ListWebACLsRequestSchema,
  ListWebACLsResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WebACLSummariesSchema,
  WebACLSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListwebaclsModel } from './model'

export const xAmzTargetAwswafRegional20161128Listwebacls = new Elysia()
  .model({
    ListWebACLsRequest: ListWebACLsRequestSchema,
    ListWebACLsResponse: ListWebACLsResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WebACLSummaries: WebACLSummariesSchema,
    WebACLSummary: WebACLSummarySchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.ListWebACLs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128ListwebaclsModel.ListWebACLsHeaders,
    body: 'ListWebACLsRequest',
    response: {
      200: 'ListWebACLsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>WebACLSummary</a> objects in the response.</p>',
      operationId: 'ListWebACLs',
    },
  })
