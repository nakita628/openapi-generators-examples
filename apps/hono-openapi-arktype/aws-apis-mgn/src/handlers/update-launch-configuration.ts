import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  BooleanSchema,
  CloudWatchLogGroupNameSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  BoundedStringSchema,
  SsmDocumentsSchema,
  LaunchConfigurationSchema,
} from '../components'

export const updateLaunchConfigurationHandler = new Hono().post(
  '/UpdateLaunchConfiguration',
  describeRoute({
    operationId: 'UpdateLaunchConfiguration',
    description: 'Updates multiple LaunchConfigurations by Source Server ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(LaunchConfigurationSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'bootMode?': type("'LEGACY_BIOS' | 'UEFI'").describe(
        'Update Launch configuration boot mode request.',
      ),
      'copyPrivateIp?': type('boolean').describe(
        'Update Launch configuration copy Private IP request.',
      ),
      'copyTags?': type('boolean').describe('Update Launch configuration copy Tags request.'),
      'enableMapAutoTagging?': type('boolean').describe('Enable map auto tagging.'),
      'launchDisposition?': type("'STOPPED' | 'STARTED'").describe(
        'Update Launch configuration launch disposition request.',
      ),
      'licensing?': type({
        'osByol?': type(BooleanSchema).and(
          type('unknown').describe('Configure BYOL OS licensing.'),
        ),
      }).describe('Configure Licensing.'),
      'mapAutoTaggingMpeID?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Launch configuration map auto tagging MPE ID.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Update Launch configuration name request.'),
      'postLaunchActions?': type({
        'cloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
          type('unknown').describe("AWS Systems Manager Command's CloudWatch log group name."),
        ),
        'deployment?': type(PostLaunchActionsDeploymentTypeSchema).and(
          type('unknown').describe(
            'Deployment type in which AWS Systems Manager Documents will be executed.',
          ),
        ),
        's3LogBucket?': type(S3LogBucketNameSchema).and(
          type('unknown').describe("AWS Systems Manager Command's logs S3 log bucket."),
        ),
        's3OutputKeyPrefix?': type(BoundedStringSchema).and(
          type('unknown').describe("AWS Systems Manager Command's logs S3 output key prefix."),
        ),
        'ssmDocuments?': type(SsmDocumentsSchema).and(
          type('unknown').describe('AWS Systems Manager Documents.'),
        ),
      }).describe('Post Launch Actions to executed on the Test or Cutover instance.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Update Launch configuration by Source Server ID request.'),
      'targetInstanceTypeRightSizingMethod?': type("'NONE' | 'BASIC'").describe(
        'Update Launch configuration Target instance right sizing request.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
