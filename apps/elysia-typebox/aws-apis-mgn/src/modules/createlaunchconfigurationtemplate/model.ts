import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  BoundedStringSchema,
  CloudWatchLogGroupNameSchema,
  PositiveIntegerSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  SsmDocumentsSchema,
  TagValueSchema,
  VolumeTypeSchema,
} from '../../components/schemas'

export const CreatelaunchconfigurationtemplateModel = {
  CreateLaunchConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLaunchConfigurationTemplateBody: t.Object({
    associatePublicIpAddress: t.Optional(
      t.Boolean({ description: 'Associate public Ip address.' }),
    ),
    bootMode: t.Optional(
      t.UnionEnum(['LEGACY_BIOS', 'UEFI'], {
        description: 'Launch configuration template boot mode.',
        default: undefined,
      }),
    ),
    copyPrivateIp: t.Optional(t.Boolean({ description: 'Copy private Ip.' })),
    copyTags: t.Optional(t.Boolean({ description: 'Copy tags.' })),
    enableMapAutoTagging: t.Optional(t.Boolean({ description: 'Enable map auto tagging.' })),
    largeVolumeConf: t.Optional(
      t.Object(
        {
          iops: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
          throughput: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
          volumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
        },
        { description: 'Launch template disk configuration.' },
      ),
    ),
    launchDisposition: t.Optional(
      t.UnionEnum(['STOPPED', 'STARTED'], {
        description: 'Launch disposition.',
        default: undefined,
      }),
    ),
    licensing: t.Optional(
      t.Object(
        { osByol: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Configure Licensing.' },
      ),
    ),
    mapAutoTaggingMpeID: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 256,
        description: 'Launch configuration template map auto tagging MPE ID.',
      }),
    ),
    postLaunchActions: t.Optional(
      t.Object(
        {
          cloudWatchLogGroupName: t.Optional(
            t.Intersect([CloudWatchLogGroupNameSchema, t.Unknown()]),
          ),
          deployment: t.Optional(t.Intersect([PostLaunchActionsDeploymentTypeSchema, t.Unknown()])),
          s3LogBucket: t.Optional(t.Intersect([S3LogBucketNameSchema, t.Unknown()])),
          s3OutputKeyPrefix: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
          ssmDocuments: t.Optional(t.Intersect([SsmDocumentsSchema, t.Unknown()])),
        },
        { description: 'Post Launch Actions to executed on the Test or Cutover instance.' },
      ),
    ),
    smallVolumeConf: t.Optional(
      t.Object(
        {
          iops: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
          throughput: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
          volumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
        },
        { description: 'Launch template disk configuration.' },
      ),
    ),
    smallVolumeMaxSize: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Small volume maximum size.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description:
          'Request to associate tags during creation of a Launch Configuration Template.',
      }),
    ),
    targetInstanceTypeRightSizingMethod: t.Optional(
      t.UnionEnum(['NONE', 'BASIC'], {
        description: 'Target instance type right-sizing method.',
        default: undefined,
      }),
    ),
  }),
} as const

export type CreatelaunchconfigurationtemplateModel = {
  [k in keyof typeof CreatelaunchconfigurationtemplateModel]: UnwrapSchema<
    (typeof CreatelaunchconfigurationtemplateModel)[k]
  >
}
