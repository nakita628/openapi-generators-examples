import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  CreateWebACLMigrationStackResponseSchema,
  CreateWebACLMigrationStackRequestSchema,
  WAFInvalidOperationExceptionSchema,
  WAFEntityMigrationExceptionSchema,
} from '../components'

export const xAmzTargetAwswafRegional20161128CreateWebAclMigrationStackHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateWebACLMigrationStack',
  describeRoute({
    operationId: 'CreateWebACLMigrationStack',
    description:
      '<p>Creates an AWS CloudFormation WAFV2 template for the specified web ACL in the specified Amazon S3 bucket. Then, in CloudFormation, you create a stack from the template, to create the web ACL and its resources in AWS WAFV2. Use this to migrate your AWS WAF Classic web ACL to the latest version of AWS WAF.</p> <p>This is part of a larger migration procedure for web ACLs from AWS WAF Classic to the latest version of AWS WAF. For the full procedure, including caveats and manual steps to complete the migration and switch over to the new web ACL, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-migrating-from-classic.html">Migrating your AWS WAF Classic resources to AWS WAF</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateWebACLMigrationStackResponseSchema)),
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
        description: 'WAFInvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidOperationExceptionSchema)),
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
        description: 'WAFEntityMigrationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFEntityMigrationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSWAF_Regional_20161128.CreateWebACLMigrationStack'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateWebACLMigrationStackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
