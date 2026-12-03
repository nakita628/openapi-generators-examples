import { Elysia } from 'elysia'
import {
  ByteMatchSetSchema,
  ByteMatchTargetStringSchema,
  ByteMatchTupleSchema,
  ByteMatchTuplesSchema,
  ChangeTokenSchema,
  CreateByteMatchSetRequestSchema,
  CreateByteMatchSetResponseSchema,
  FieldToMatchSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  PositionalConstraintSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  TextTransformationSchema,
  WAFDisallowedNameExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128CreatebytematchsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Createbytematchset = new Elysia()
  .model({
    ByteMatchSet: ByteMatchSetSchema,
    ByteMatchTargetString: ByteMatchTargetStringSchema,
    ByteMatchTuple: ByteMatchTupleSchema,
    ByteMatchTuples: ByteMatchTuplesSchema,
    ChangeToken: ChangeTokenSchema,
    CreateByteMatchSetRequest: CreateByteMatchSetRequestSchema,
    CreateByteMatchSetResponse: CreateByteMatchSetResponseSchema,
    FieldToMatch: FieldToMatchSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    PositionalConstraint: PositionalConstraintSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    TextTransformation: TextTransformationSchema,
    WAFDisallowedNameException: WAFDisallowedNameExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.CreateByteMatchSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128CreatebytematchsetModel.CreateByteMatchSetHeaders,
    body: 'CreateByteMatchSetRequest',
    response: {
      200: 'CreateByteMatchSetResponse',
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
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Creates a <code>ByteMatchSet</code>. You then use <a>UpdateByteMatchSet</a> to identify the part of a web request that you want AWS WAF to inspect, such as the values of the <code>User-Agent</code> header or the query string. For example, you can create a <code>ByteMatchSet</code> that matches any requests with <code>User-Agent</code> headers that contain the string <code>BadBot</code>. You can then configure AWS WAF to reject those requests.</p> <p>To create and configure a <code>ByteMatchSet</code>, perform the following steps:</p> <ol> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>CreateByteMatchSet</code> request.</p> </li> <li> <p>Submit a <code>CreateByteMatchSet</code> request.</p> </li> <li> <p>Use <code>GetChangeToken</code> to get the change token that you provide in the <code>ChangeToken</code> parameter of an <code>UpdateByteMatchSet</code> request.</p> </li> <li> <p>Submit an <a>UpdateByteMatchSet</a> request to specify the part of the request that you want AWS WAF to inspect (for example, the header or the URI) and the value that you want AWS WAF to watch for.</p> </li> </ol> <p>For more information about how to use the AWS WAF API to allow or block HTTP requests, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">AWS WAF Developer Guide</a>.</p>',
      operationId: 'CreateByteMatchSet',
    },
  })
