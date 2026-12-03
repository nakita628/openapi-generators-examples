import { Elysia } from 'elysia'
import {
  FieldToMatchSchema,
  GetSqlInjectionMatchSetRequestSchema,
  GetSqlInjectionMatchSetResponseSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  SqlInjectionMatchSetSchema,
  SqlInjectionMatchTupleSchema,
  SqlInjectionMatchTuplesSchema,
  TextTransformationSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20150824GetsqlinjectionmatchsetModel } from './model'

export const xAmzTargetAwswaf20150824Getsqlinjectionmatchset = new Elysia()
  .model({
    FieldToMatch: FieldToMatchSchema,
    GetSqlInjectionMatchSetRequest: GetSqlInjectionMatchSetRequestSchema,
    GetSqlInjectionMatchSetResponse: GetSqlInjectionMatchSetResponseSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    SqlInjectionMatchSet: SqlInjectionMatchSetSchema,
    SqlInjectionMatchTuple: SqlInjectionMatchTupleSchema,
    SqlInjectionMatchTuples: SqlInjectionMatchTuplesSchema,
    TextTransformation: TextTransformationSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20150824GetsqlinjectionmatchsetModel.GetSqlInjectionMatchSetHeaders,
    body: 'GetSqlInjectionMatchSetRequest',
    response: {
      200: 'GetSqlInjectionMatchSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>SqlInjectionMatchSet</a> that is specified by <code>SqlInjectionMatchSetId</code>.</p>',
      operationId: 'GetSqlInjectionMatchSet',
    },
  })
