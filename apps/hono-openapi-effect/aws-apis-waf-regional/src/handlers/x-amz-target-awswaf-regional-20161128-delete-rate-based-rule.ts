import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFStaleDataExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
  WAFReferencedItemExceptionSchema,
  WAFNonEmptyEntityExceptionSchema,
  DeleteRateBasedRuleResponseSchema,
  DeleteRateBasedRuleRequestSchema,
} from '../components'

export const xAmzTargetAwswafRegional20161128DeleteRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRateBasedRule',
  describeRoute({
    operationId: 'DeleteRateBasedRule',
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes a <a>RateBasedRule</a>. You can\'t delete a rule if it\'s still used in any <code>WebACL</code> objects or if it still includes any predicates, such as <code>ByteMatchSet</code> objects.</p> <p>If you just want to remove a rule from a <code>WebACL</code>, use <a>UpdateWebACL</a>.</p> <p>To permanently delete a <code>RateBasedRule</code> from AWS WAF, perform the following steps:</p> <ol> <li> <p>Update the <code>RateBasedRule</code> to remove predicates, if any. For more information, see <a>UpdateRateBasedRule</a>.</p> </li> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>DeleteRateBasedRule</code> request.</p> </li> <li> <p>Submit a <code>DeleteRateBasedRule</code> request.</p> </li> </ol>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteRateBasedRuleResponseSchema)),
          },
        },
      },
      '480': {
        description: 'WAFStaleDataException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFStaleDataExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'WAFInternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInternalErrorExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'WAFInvalidAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidAccountExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'WAFNonexistentItemException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFNonexistentItemExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'WAFReferencedItemException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFReferencedItemExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'WAFNonEmptyEntityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFNonEmptyEntityExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'WAFTagOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFTagOperationExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'WAFTagOperationInternalErrorException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(WAFTagOperationInternalErrorExceptionSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSWAF_Regional_20161128.DeleteRateBasedRule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteRateBasedRuleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
