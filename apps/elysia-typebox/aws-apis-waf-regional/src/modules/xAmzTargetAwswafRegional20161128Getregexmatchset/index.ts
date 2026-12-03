import { Elysia } from 'elysia'
import {
  FieldToMatchSchema,
  GetRegexMatchSetRequestSchema,
  GetRegexMatchSetResponseSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  RegexMatchSetSchema,
  RegexMatchTupleSchema,
  RegexMatchTuplesSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  TextTransformationSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetregexmatchsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Getregexmatchset = new Elysia()
  .model({
    FieldToMatch: FieldToMatchSchema,
    GetRegexMatchSetRequest: GetRegexMatchSetRequestSchema,
    GetRegexMatchSetResponse: GetRegexMatchSetResponseSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    RegexMatchSet: RegexMatchSetSchema,
    RegexMatchTuple: RegexMatchTupleSchema,
    RegexMatchTuples: RegexMatchTuplesSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    TextTransformation: TextTransformationSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetRegexMatchSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetregexmatchsetModel.GetRegexMatchSetHeaders,
    body: 'GetRegexMatchSetRequest',
    response: {
      200: 'GetRegexMatchSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>RegexMatchSet</a> specified by <code>RegexMatchSetId</code>.</p>',
      operationId: 'GetRegexMatchSet',
    },
  })
