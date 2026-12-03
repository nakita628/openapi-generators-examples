import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  CreateXssMatchSetRequestSchema,
  CreateXssMatchSetResponseSchema,
  FieldToMatchSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  TextTransformationSchema,
  WAFDisallowedNameExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFStaleDataExceptionSchema,
  XssMatchSetSchema,
  XssMatchTupleSchema,
  XssMatchTuplesSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128CreatexssmatchsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Createxssmatchset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    CreateXssMatchSetRequest: CreateXssMatchSetRequestSchema,
    CreateXssMatchSetResponse: CreateXssMatchSetResponseSchema,
    FieldToMatch: FieldToMatchSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    TextTransformation: TextTransformationSchema,
    WAFDisallowedNameException: WAFDisallowedNameExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
    XssMatchSet: XssMatchSetSchema,
    XssMatchTuple: XssMatchTupleSchema,
    XssMatchTuples: XssMatchTuplesSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.CreateXssMatchSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128CreatexssmatchsetModel.CreateXssMatchSetHeaders,
    body: 'CreateXssMatchSetRequest',
    response: {
      200: 'CreateXssMatchSetResponse',
      480: 'WAFDisallowedNameException',
      481: 'WAFInternalErrorException',
      482: 'WAFInvalidAccountException',
      483: 'WAFInvalidParameterException',
      484: 'WAFStaleDataException',
      485: 'WAFLimitsExceededException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Creates an <a>XssMatchSet</a>, which you use to allow, block, or count requests that contain cross-site scripting attacks in the specified part of web requests. AWS WAF searches for character sequences that are likely to be malicious strings.</p> <p>To create and configure an <code>XssMatchSet</code>, perform the following steps:</p> <ol> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>CreateXssMatchSet</code> request.</p> </li> <li> <p>Submit a <code>CreateXssMatchSet</code> request.</p> </li> <li> <p>Use <code>GetChangeToken</code> to get the change token that you provide in the <code>ChangeToken</code> parameter of an <a>UpdateXssMatchSet</a> request.</p> </li> <li> <p>Submit an <a>UpdateXssMatchSet</a> request to specify the parts of web requests in which you want to allow, block, or count cross-site scripting attacks.</p> </li> </ol> <p>For more information about how to use the AWS WAF API to allow or block HTTP requests, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">AWS WAF Developer Guide</a>.</p>',
      operationId: 'CreateXssMatchSet',
    },
  })
