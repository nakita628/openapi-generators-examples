import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      associatePublicIpAddress: z
        .boolean()
        .meta({ description: 'Associate public Ip address.' })
        .exactOptional(),
      bootMode: z
        .enum(['LEGACY_BIOS', 'UEFI'])
        .meta({ description: 'Launch configuration template boot mode.' })
        .exactOptional(),
      copyPrivateIp: z.boolean().meta({ description: 'Copy private Ip.' }).exactOptional(),
      copyTags: z.boolean().meta({ description: 'Copy tags.' }).exactOptional(),
      enableMapAutoTagging: z
        .boolean()
        .meta({ description: 'Enable map auto tagging.' })
        .exactOptional(),
      largeVolumeConf: z
        .object({
          iops: z
            .intersection(
              PositiveIntegerSchema,
              z.any().meta({ description: 'Launch template disk iops configuration.' }),
            )
            .exactOptional(),
          throughput: z
            .intersection(
              PositiveIntegerSchema,
              z.any().meta({ description: 'Launch template disk throughput configuration.' }),
            )
            .exactOptional(),
          volumeType: z
            .intersection(
              VolumeTypeSchema,
              z.any().meta({ description: 'Launch template disk volume type configuration.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Launch template disk configuration.' })
        .exactOptional(),
      launchConfigurationTemplateID: z
        .string()
        .regex(/^lct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'Launch Configuration Template ID.' }),
      launchDisposition: z
        .enum(['STOPPED', 'STARTED'])
        .meta({ description: 'Launch disposition.' })
        .exactOptional(),
      licensing: z
        .object({
          osByol: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Configure BYOL OS licensing.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Configure Licensing.' })
        .exactOptional(),
      mapAutoTaggingMpeID: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'Launch configuration template map auto tagging MPE ID.' })
        .exactOptional(),
      postLaunchActions: z
        .object({
          cloudWatchLogGroupName: z
            .intersection(
              CloudWatchLogGroupNameSchema,
              z
                .any()
                .meta({ description: "AWS Systems Manager Command's CloudWatch log group name." }),
            )
            .exactOptional(),
          deployment: z
            .intersection(
              PostLaunchActionsDeploymentTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Deployment type in which AWS Systems Manager Documents will be executed.',
                }),
            )
            .exactOptional(),
          s3LogBucket: z
            .intersection(
              S3LogBucketNameSchema,
              z.any().meta({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
            )
            .exactOptional(),
          s3OutputKeyPrefix: z
            .intersection(
              BoundedStringSchema,
              z
                .any()
                .meta({ description: "AWS Systems Manager Command's logs S3 output key prefix." }),
            )
            .exactOptional(),
          ssmDocuments: z
            .intersection(
              SsmDocumentsSchema,
              z.any().meta({ description: 'AWS Systems Manager Documents.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Post Launch Actions to executed on the Test or Cutover instance.' })
        .exactOptional(),
      smallVolumeConf: z
        .object({
          iops: z
            .intersection(
              PositiveIntegerSchema,
              z.any().meta({ description: 'Launch template disk iops configuration.' }),
            )
            .exactOptional(),
          throughput: z
            .intersection(
              PositiveIntegerSchema,
              z.any().meta({ description: 'Launch template disk throughput configuration.' }),
            )
            .exactOptional(),
          volumeType: z
            .intersection(
              VolumeTypeSchema,
              z.any().meta({ description: 'Launch template disk volume type configuration.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Launch template disk configuration.' })
        .exactOptional(),
      smallVolumeMaxSize: z
        .int()
        .min(0)
        .meta({ description: 'Small volume maximum size.' })
        .exactOptional(),
      targetInstanceTypeRightSizingMethod: z
        .enum(['NONE', 'BASIC'])
        .meta({ description: 'Target instance type right-sizing method.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
