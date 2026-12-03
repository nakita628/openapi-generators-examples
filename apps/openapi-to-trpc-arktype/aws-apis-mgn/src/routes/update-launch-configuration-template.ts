import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  BoundedStringSchema,
  CloudWatchLogGroupNameSchema,
  LaunchConfigurationTemplateSchema,
  PositiveIntegerSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  SsmDocumentsSchema,
  VolumeTypeSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateLaunchConfigurationTemplateRouter = t.router({
  postUpdateLaunchConfigurationTemplate: t.procedure
    .input(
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
    )
    .output(LaunchConfigurationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
