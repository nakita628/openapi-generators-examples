import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
  WAFBadRequestExceptionSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
} from '../components'

export const xAmzTargetAwswafRegional20161128TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Associates tags with the specified AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.</p> <p>Tagging is only available through the API, SDKs, and CLI. You can\'t manage or view tags through the AWS WAF Classic console. You can use this action to tag the AWS resources that you manage through AWS WAF Classic: web ACLs, rule groups, and rules. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'WAFLimitsExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFLimitsExceededExceptionSchema)),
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
        description: 'WAFBadRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFBadRequestExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'WAFTagOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFTagOperationExceptionSchema)),
          },
        },
      },
      '486': {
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
        'x-amz-target': Schema.Literal('AWSWAF_Regional_20161128.TagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(TagResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
