import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      bootMode: z
        .enum(['LEGACY_BIOS', 'UEFI'])
        .meta({ description: 'Update Launch configuration boot mode request.' })
        .exactOptional(),
      copyPrivateIp: z
        .boolean()
        .meta({ description: 'Update Launch configuration copy Private IP request.' })
        .exactOptional(),
      copyTags: z
        .boolean()
        .meta({ description: 'Update Launch configuration copy Tags request.' })
        .exactOptional(),
      enableMapAutoTagging: z
        .boolean()
        .meta({ description: 'Enable map auto tagging.' })
        .exactOptional(),
      launchDisposition: z
        .enum(['STOPPED', 'STARTED'])
        .meta({ description: 'Update Launch configuration launch disposition request.' })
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
        .meta({ description: 'Launch configuration map auto tagging MPE ID.' })
        .exactOptional(),
      name: z
        .string()
        .min(0)
        .max(128)
        .meta({ description: 'Update Launch configuration name request.' })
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
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Update Launch configuration by Source Server ID request.' }),
      targetInstanceTypeRightSizingMethod: z
        .enum(['NONE', 'BASIC'])
        .meta({ description: 'Update Launch configuration Target instance right sizing request.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
