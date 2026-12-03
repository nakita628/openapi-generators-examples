import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFDuplicateItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
  CreateRegexPatternSetResponseSchema,
  CreateRegexPatternSetRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729CreateRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
  describeRoute({
    operationId: 'CreateRegexPatternSet',
    description:
      'Creates a <a>RegexPatternSet</a>, which you reference in a <a>RegexPatternSetReferenceStatement</a>, to have WAF inspect a web request component for the specified patterns.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateRegexPatternSetResponseSchema)),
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
        description: 'WAFDuplicateItemException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFDuplicateItemExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'WAFOptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFOptimisticLockExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'WAFLimitsExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFLimitsExceededExceptionSchema)),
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
      '487': {
        description: 'WAFInvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidOperationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSWAF_20190729.CreateRegexPatternSet'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateRegexPatternSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
