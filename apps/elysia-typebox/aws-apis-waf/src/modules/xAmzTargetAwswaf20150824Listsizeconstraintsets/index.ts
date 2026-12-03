import { Elysia } from 'elysia'
import {
  ListSizeConstraintSetsRequestSchema,
  ListSizeConstraintSetsResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  SizeConstraintSetSummariesSchema,
  SizeConstraintSetSummarySchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20150824ListsizeconstraintsetsModel } from './model'

export const xAmzTargetAwswaf20150824Listsizeconstraintsets = new Elysia()
  .model({
    ListSizeConstraintSetsRequest: ListSizeConstraintSetsRequestSchema,
    ListSizeConstraintSetsResponse: ListSizeConstraintSetsResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    SizeConstraintSetSummaries: SizeConstraintSetSummariesSchema,
    SizeConstraintSetSummary: SizeConstraintSetSummarySchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20150824ListsizeconstraintsetsModel.ListSizeConstraintSetsHeaders,
    body: 'ListSizeConstraintSetsRequest',
    response: {
      200: 'ListSizeConstraintSetsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>SizeConstraintSetSummary</a> objects.</p>',
      operationId: 'ListSizeConstraintSets',
    },
  })
