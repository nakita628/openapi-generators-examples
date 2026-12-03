import { Elysia } from 'elysia'
import {
  ComparisonOperatorSchema,
  FieldToMatchSchema,
  GetSizeConstraintSetRequestSchema,
  GetSizeConstraintSetResponseSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  SizeSchema,
  SizeConstraintSchema,
  SizeConstraintSetSchema,
  SizeConstraintsSchema,
  TextTransformationSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetsizeconstraintsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Getsizeconstraintset = new Elysia()
  .model({
    ComparisonOperator: ComparisonOperatorSchema,
    FieldToMatch: FieldToMatchSchema,
    GetSizeConstraintSetRequest: GetSizeConstraintSetRequestSchema,
    GetSizeConstraintSetResponse: GetSizeConstraintSetResponseSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    Size: SizeSchema,
    SizeConstraint: SizeConstraintSchema,
    SizeConstraintSet: SizeConstraintSetSchema,
    SizeConstraints: SizeConstraintsSchema,
    TextTransformation: TextTransformationSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetSizeConstraintSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetsizeconstraintsetModel.GetSizeConstraintSetHeaders,
    body: 'GetSizeConstraintSetRequest',
    response: {
      200: 'GetSizeConstraintSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>SizeConstraintSet</a> specified by <code>SizeConstraintSetId</code>.</p>',
      operationId: 'GetSizeConstraintSet',
    },
  })
