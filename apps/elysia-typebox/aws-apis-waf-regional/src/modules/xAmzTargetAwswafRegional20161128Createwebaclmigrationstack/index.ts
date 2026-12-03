import { Elysia } from 'elysia'
import {
  CreateWebACLMigrationStackRequestSchema,
  CreateWebACLMigrationStackResponseSchema,
  IgnoreUnsupportedTypeSchema,
  ResourceIdSchema,
  S3BucketNameSchema,
  S3ObjectUrlSchema,
  WAFEntityMigrationExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128CreatewebaclmigrationstackModel } from './model'

export const xAmzTargetAwswafRegional20161128Createwebaclmigrationstack = new Elysia()
  .model({
    CreateWebACLMigrationStackRequest: CreateWebACLMigrationStackRequestSchema,
    CreateWebACLMigrationStackResponse: CreateWebACLMigrationStackResponseSchema,
    IgnoreUnsupportedType: IgnoreUnsupportedTypeSchema,
    ResourceId: ResourceIdSchema,
    S3BucketName: S3BucketNameSchema,
    S3ObjectUrl: S3ObjectUrlSchema,
    WAFEntityMigrationException: WAFEntityMigrationExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateWebACLMigrationStack',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128CreatewebaclmigrationstackModel.CreateWebACLMigrationStackHeaders,
      body: 'CreateWebACLMigrationStackRequest',
      response: {
        200: 'CreateWebACLMigrationStackResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFInvalidParameterException',
        482: 'WAFInvalidOperationException',
        483: 'WAFNonexistentItemException',
        484: 'WAFEntityMigrationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates an AWS CloudFormation WAFV2 template for the specified web ACL in the specified Amazon S3 bucket. Then, in CloudFormation, you create a stack from the template, to create the web ACL and its resources in AWS WAFV2. Use this to migrate your AWS WAF Classic web ACL to the latest version of AWS WAF.</p> <p>This is part of a larger migration procedure for web ACLs from AWS WAF Classic to the latest version of AWS WAF. For the full procedure, including caveats and manual steps to complete the migration and switch over to the new web ACL, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-migrating-from-classic.html">Migrating your AWS WAF Classic resources to AWS WAF</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. </p>',
        operationId: 'CreateWebACLMigrationStack',
      },
    },
  )
