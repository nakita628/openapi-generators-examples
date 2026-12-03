import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  GetRateBasedStatementManagedKeysResponseSchema,
  GetRateBasedStatementManagedKeysRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729GetRateBasedStatementManagedKeysHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys',
  describeRoute({
    operationId: 'GetRateBasedStatementManagedKeys',
    description:
      "<p>Retrieves the keys that are currently blocked by a rate-based rule instance. The maximum number of managed keys that can be blocked for a single rate-based rule instance is 10,000. If more than 10,000 addresses exceed the rate limit, those with the highest rates are blocked.</p> <p>For a rate-based rule that you've defined inside a rule group, provide the name of the rule group reference statement in your request, in addition to the rate-based rule name and the web ACL name. </p> <p>WAF monitors web requests and manages keys independently for each unique combination of web ACL, optional rule group, and rate-based rule. For example, if you define a rate-based rule inside a rule group, and then use the rule group in a web ACL, WAF monitors web requests and manages keys for that web ACL, rule group reference statement, and rate-based rule instance. If you use the same rule group in a second web ACL, WAF monitors web requests and manages keys for this second usage completely independent of your first. </p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GetRateBasedStatementManagedKeysResponseSchema),
            ),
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
        description: 'WAFNonexistentItemException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFNonexistentItemExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('AWSWAF_20190729.GetRateBasedStatementManagedKeys'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetRateBasedStatementManagedKeysRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
