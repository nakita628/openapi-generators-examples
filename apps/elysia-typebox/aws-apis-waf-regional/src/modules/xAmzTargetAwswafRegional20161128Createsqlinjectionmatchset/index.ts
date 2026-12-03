import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  CreateSqlInjectionMatchSetRequestSchema,
  CreateSqlInjectionMatchSetResponseSchema,
  FieldToMatchSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  SqlInjectionMatchSetSchema,
  SqlInjectionMatchTupleSchema,
  SqlInjectionMatchTuplesSchema,
  TextTransformationSchema,
  WAFDisallowedNameExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128CreatesqlinjectionmatchsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Createsqlinjectionmatchset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    CreateSqlInjectionMatchSetRequest: CreateSqlInjectionMatchSetRequestSchema,
    CreateSqlInjectionMatchSetResponse: CreateSqlInjectionMatchSetResponseSchema,
    FieldToMatch: FieldToMatchSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    SqlInjectionMatchSet: SqlInjectionMatchSetSchema,
    SqlInjectionMatchTuple: SqlInjectionMatchTupleSchema,
    SqlInjectionMatchTuples: SqlInjectionMatchTuplesSchema,
    TextTransformation: TextTransformationSchema,
    WAFDisallowedNameException: WAFDisallowedNameExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateSqlInjectionMatchSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128CreatesqlinjectionmatchsetModel.CreateSqlInjectionMatchSetHeaders,
      body: 'CreateSqlInjectionMatchSetRequest',
      response: {
        200: 'CreateSqlInjectionMatchSetResponse',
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
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Creates a <a>SqlInjectionMatchSet</a>, which you use to allow, block, or count requests that contain snippets of SQL code in a specified part of web requests. AWS WAF searches for character sequences that are likely to be malicious strings.</p> <p>To create and configure a <code>SqlInjectionMatchSet</code>, perform the following steps:</p> <ol> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>CreateSqlInjectionMatchSet</code> request.</p> </li> <li> <p>Submit a <code>CreateSqlInjectionMatchSet</code> request.</p> </li> <li> <p>Use <code>GetChangeToken</code> to get the change token that you provide in the <code>ChangeToken</code> parameter of an <a>UpdateSqlInjectionMatchSet</a> request.</p> </li> <li> <p>Submit an <a>UpdateSqlInjectionMatchSet</a> request to specify the parts of web requests in which you want to allow, block, or count malicious SQL code.</p> </li> </ol> <p>For more information about how to use the AWS WAF API to allow or block HTTP requests, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">AWS WAF Developer Guide</a>.</p>',
        operationId: 'CreateSqlInjectionMatchSet',
      },
    },
  )
