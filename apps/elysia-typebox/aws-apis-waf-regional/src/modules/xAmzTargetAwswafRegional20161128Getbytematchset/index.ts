import { Elysia } from 'elysia'
import {
  ByteMatchSetSchema,
  ByteMatchTargetStringSchema,
  ByteMatchTupleSchema,
  ByteMatchTuplesSchema,
  FieldToMatchSchema,
  GetByteMatchSetRequestSchema,
  GetByteMatchSetResponseSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  PositionalConstraintSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  TextTransformationSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetbytematchsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Getbytematchset = new Elysia()
  .model({
    ByteMatchSet: ByteMatchSetSchema,
    ByteMatchTargetString: ByteMatchTargetStringSchema,
    ByteMatchTuple: ByteMatchTupleSchema,
    ByteMatchTuples: ByteMatchTuplesSchema,
    FieldToMatch: FieldToMatchSchema,
    GetByteMatchSetRequest: GetByteMatchSetRequestSchema,
    GetByteMatchSetResponse: GetByteMatchSetResponseSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    PositionalConstraint: PositionalConstraintSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    TextTransformation: TextTransformationSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetByteMatchSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetbytematchsetModel.GetByteMatchSetHeaders,
    body: 'GetByteMatchSetRequest',
    response: {
      200: 'GetByteMatchSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>ByteMatchSet</a> specified by <code>ByteMatchSetId</code>.</p>',
      operationId: 'GetByteMatchSet',
    },
  })
