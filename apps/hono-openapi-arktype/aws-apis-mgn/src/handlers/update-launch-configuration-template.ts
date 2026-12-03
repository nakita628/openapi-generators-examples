import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  LaunchConfigurationTemplateSchema,
  PositiveIntegerSchema,
  VolumeTypeSchema,
  BooleanSchema,
  CloudWatchLogGroupNameSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  BoundedStringSchema,
  SsmDocumentsSchema,
  AccessDeniedExceptionSchema,
} from '../components'

export const updateLaunchConfigurationTemplateHandler = new Hono().post(
  '/UpdateLaunchConfigurationTemplate',
  describeRoute({
    operationId: 'UpdateLaunchConfigurationTemplate',
    description: 'Updates an existing Launch Configuration Template by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(LaunchConfigurationTemplateSchema) } },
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
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'associatePublicIpAddress?': type('boolean').describe('Associate public Ip address.'),
      'bootMode?': type("'LEGACY_BIOS' | 'UEFI'").describe(
        'Launch configuration template boot mode.',
      ),
      'copyPrivateIp?': type('boolean').describe('Copy private Ip.'),
      'copyTags?': type('boolean').describe('Copy tags.'),
      'enableMapAutoTagging?': type('boolean').describe('Enable map auto tagging.'),
      'largeVolumeConf?': type({
        'iops?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk iops configuration.'),
        ),
        'throughput?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk throughput configuration.'),
        ),
        'volumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe('Launch template disk volume type configuration.'),
        ),
      }).describe('Launch template disk configuration.'),
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Launch Configuration Template ID.'),
      'launchDisposition?': type("'STOPPED' | 'STARTED'").describe('Launch disposition.'),
      'licensing?': type({
        'osByol?': type(BooleanSchema).and(
          type('unknown').describe('Configure BYOL OS licensing.'),
        ),
      }).describe('Configure Licensing.'),
      'mapAutoTaggingMpeID?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Launch configuration template map auto tagging MPE ID.'),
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
      'smallVolumeConf?': type({
        'iops?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk iops configuration.'),
        ),
        'throughput?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk throughput configuration.'),
        ),
        'volumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe('Launch template disk volume type configuration.'),
        ),
      }).describe('Launch template disk configuration.'),
      'smallVolumeMaxSize?': type('number.integer >= 0').describe('Small volume maximum size.'),
      'targetInstanceTypeRightSizingMethod?': type("'NONE' | 'BASIC'").describe(
        'Target instance type right-sizing method.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
