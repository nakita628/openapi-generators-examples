import { Elysia } from 'elysia'
import {
  GeoMatchConstraintSchema,
  GeoMatchConstraintTypeSchema,
  GeoMatchConstraintValueSchema,
  GeoMatchConstraintsSchema,
  GeoMatchSetSchema,
  GetGeoMatchSetRequestSchema,
  GetGeoMatchSetResponseSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20150824GetgeomatchsetModel } from './model'

export const xAmzTargetAwswaf20150824Getgeomatchset = new Elysia()
  .model({
    GeoMatchConstraint: GeoMatchConstraintSchema,
    GeoMatchConstraintType: GeoMatchConstraintTypeSchema,
    GeoMatchConstraintValue: GeoMatchConstraintValueSchema,
    GeoMatchConstraints: GeoMatchConstraintsSchema,
    GeoMatchSet: GeoMatchSetSchema,
    GetGeoMatchSetRequest: GetGeoMatchSetRequestSchema,
    GetGeoMatchSetResponse: GetGeoMatchSetResponseSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20150824GetgeomatchsetModel.GetGeoMatchSetHeaders,
    body: 'GetGeoMatchSetRequest',
    response: {
      200: 'GetGeoMatchSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>GeoMatchSet</a> that is specified by <code>GeoMatchSetId</code>.</p>',
      operationId: 'GetGeoMatchSet',
    },
  })
