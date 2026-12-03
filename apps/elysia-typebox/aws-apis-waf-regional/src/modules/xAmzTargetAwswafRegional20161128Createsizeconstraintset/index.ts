import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  ComparisonOperatorSchema,
  CreateSizeConstraintSetRequestSchema,
  CreateSizeConstraintSetResponseSchema,
  FieldToMatchSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  SizeSchema,
  SizeConstraintSchema,
  SizeConstraintSetSchema,
  SizeConstraintsSchema,
  TextTransformationSchema,
  WAFDisallowedNameExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128CreatesizeconstraintsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Createsizeconstraintset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    CreateSizeConstraintSetRequest: CreateSizeConstraintSetRequestSchema,
    CreateSizeConstraintSetResponse: CreateSizeConstraintSetResponseSchema,
    FieldToMatch: FieldToMatchSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    Size: SizeSchema,
    SizeConstraint: SizeConstraintSchema,
    SizeConstraintSet: SizeConstraintSetSchema,
    SizeConstraints: SizeConstraintsSchema,
    TextTransformation: TextTransformationSchema,
    WAFDisallowedNameException: WAFDisallowedNameExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateSizeConstraintSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128CreatesizeconstraintsetModel.CreateSizeConstraintSetHeaders,
      body: 'CreateSizeConstraintSetRequest',
      response: {
        200: 'CreateSizeConstraintSetResponse',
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
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Creates a <code>SizeConstraintSet</code>. You then use <a>UpdateSizeConstraintSet</a> to identify the part of a web request that you want AWS WAF to check for length, such as the length of the <code>User-Agent</code> header or the length of the query string. For example, you can create a <code>SizeConstraintSet</code> that matches any requests that have a query string that is longer than 100 bytes. You can then configure AWS WAF to reject those requests.</p> <p>To create and configure a <code>SizeConstraintSet</code>, perform the following steps:</p> <ol> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>CreateSizeConstraintSet</code> request.</p> </li> <li> <p>Submit a <code>CreateSizeConstraintSet</code> request.</p> </li> <li> <p>Use <code>GetChangeToken</code> to get the change token that you provide in the <code>ChangeToken</code> parameter of an <code>UpdateSizeConstraintSet</code> request.</p> </li> <li> <p>Submit an <a>UpdateSizeConstraintSet</a> request to specify the part of the request that you want AWS WAF to inspect (for example, the header or the URI) and the value that you want AWS WAF to watch for.</p> </li> </ol> <p>For more information about how to use the AWS WAF API to allow or block HTTP requests, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">AWS WAF Developer Guide</a>.</p>',
        operationId: 'CreateSizeConstraintSet',
      },
    },
  )
