import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      associatePublicIpAddress: v.optional(
        v.pipe(v.boolean(), v.description('Associate public Ip address.')),
      ),
      bootMode: v.optional(
        v.pipe(
          v.picklist(['LEGACY_BIOS', 'UEFI']),
          v.description('Launch configuration template boot mode.'),
        ),
      ),
      copyPrivateIp: v.optional(v.pipe(v.boolean(), v.description('Copy private Ip.'))),
      copyTags: v.optional(v.pipe(v.boolean(), v.description('Copy tags.'))),
      enableMapAutoTagging: v.optional(
        v.pipe(v.boolean(), v.description('Enable map auto tagging.')),
      ),
      largeVolumeConf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              iops: v.intersect([
                PositiveIntegerSchema,
                v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
              ]),
              throughput: v.intersect([
                PositiveIntegerSchema,
                v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
              ]),
              volumeType: v.intersect([
                VolumeTypeSchema,
                v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
              ]),
            }),
          ),
          v.description('Launch template disk configuration.'),
        ),
      ),
      launchConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('Launch Configuration Template ID.'),
      ),
      launchDisposition: v.optional(
        v.pipe(v.picklist(['STOPPED', 'STARTED']), v.description('Launch disposition.')),
      ),
      licensing: v.optional(
        v.pipe(
          v.partial(
            v.object({
              osByol: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Configure BYOL OS licensing.')),
              ]),
            }),
          ),
          v.description('Configure Licensing.'),
        ),
      ),
      mapAutoTaggingMpeID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('Launch configuration template map auto tagging MPE ID.'),
        ),
      ),
      postLaunchActions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              cloudWatchLogGroupName: v.intersect([
                CloudWatchLogGroupNameSchema,
                v.pipe(
                  v.any(),
                  v.description("AWS Systems Manager Command's CloudWatch log group name."),
                ),
              ]),
              deployment: v.intersect([
                PostLaunchActionsDeploymentTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Deployment type in which AWS Systems Manager Documents will be executed.',
                  ),
                ),
              ]),
              s3LogBucket: v.intersect([
                S3LogBucketNameSchema,
                v.pipe(v.any(), v.description("AWS Systems Manager Command's logs S3 log bucket.")),
              ]),
              s3OutputKeyPrefix: v.intersect([
                BoundedStringSchema,
                v.pipe(
                  v.any(),
                  v.description("AWS Systems Manager Command's logs S3 output key prefix."),
                ),
              ]),
              ssmDocuments: v.intersect([
                SsmDocumentsSchema,
                v.pipe(v.any(), v.description('AWS Systems Manager Documents.')),
              ]),
            }),
          ),
          v.description('Post Launch Actions to executed on the Test or Cutover instance.'),
        ),
      ),
      smallVolumeConf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              iops: v.intersect([
                PositiveIntegerSchema,
                v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
              ]),
              throughput: v.intersect([
                PositiveIntegerSchema,
                v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
              ]),
              volumeType: v.intersect([
                VolumeTypeSchema,
                v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
              ]),
            }),
          ),
          v.description('Launch template disk configuration.'),
        ),
      ),
      smallVolumeMaxSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Small volume maximum size.'),
        ),
      ),
      targetInstanceTypeRightSizingMethod: v.optional(
        v.pipe(
          v.picklist(['NONE', 'BASIC']),
          v.description('Target instance type right-sizing method.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
