import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  CreateGeoMatchSetRequestSchema,
  CreateGeoMatchSetResponseSchema,
  GeoMatchConstraintSchema,
  GeoMatchConstraintTypeSchema,
  GeoMatchConstraintValueSchema,
  GeoMatchConstraintsSchema,
  GeoMatchSetSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  WAFDisallowedNameExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128CreategeomatchsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Creategeomatchset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    CreateGeoMatchSetRequest: CreateGeoMatchSetRequestSchema,
    CreateGeoMatchSetResponse: CreateGeoMatchSetResponseSchema,
    GeoMatchConstraint: GeoMatchConstraintSchema,
    GeoMatchConstraintType: GeoMatchConstraintTypeSchema,
    GeoMatchConstraintValue: GeoMatchConstraintValueSchema,
    GeoMatchConstraints: GeoMatchConstraintsSchema,
    GeoMatchSet: GeoMatchSetSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    WAFDisallowedNameException: WAFDisallowedNameExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.CreateGeoMatchSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128CreategeomatchsetModel.CreateGeoMatchSetHeaders,
    body: 'CreateGeoMatchSetRequest',
    response: {
      200: 'CreateGeoMatchSetResponse',
      480: 'WAFStaleDataException',
      481: 'WAFInternalErrorException',
      482: 'WAFInvalidAccountException',
      483: 'WAFDisallowedNameException',
      484: 'WAFInvalidParameterException',
      485: 'WAFLimitsExceededException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Creates an <a>GeoMatchSet</a>, which you use to specify which web requests you want to allow or block based on the country that the requests originate from. For example, if you\'re receiving a lot of requests from one or more countries and you want to block the requests, you can create an <code>GeoMatchSet</code> that contains those countries and then configure AWS WAF to block the requests. </p> <p>To create and configure a <code>GeoMatchSet</code>, perform the following steps:</p> <ol> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>CreateGeoMatchSet</code> request.</p> </li> <li> <p>Submit a <code>CreateGeoMatchSet</code> request.</p> </li> <li> <p>Use <code>GetChangeToken</code> to get the change token that you provide in the <code>ChangeToken</code> parameter of an <a>UpdateGeoMatchSet</a> request.</p> </li> <li> <p>Submit an <code>UpdateGeoMatchSetSet</code> request to specify the countries that you want AWS WAF to watch for.</p> </li> </ol> <p>For more information about how to use the AWS WAF API to allow or block HTTP requests, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">AWS WAF Developer Guide</a>.</p>',
      operationId: 'CreateGeoMatchSet',
    },
  })
