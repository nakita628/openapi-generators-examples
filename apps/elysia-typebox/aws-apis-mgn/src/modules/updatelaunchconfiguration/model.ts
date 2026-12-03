import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  BoundedStringSchema,
  CloudWatchLogGroupNameSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  SsmDocumentsSchema,
} from '../../components/schemas'

export const UpdatelaunchconfigurationModel = {
  UpdateLaunchConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLaunchConfigurationBody: t.Object({
    bootMode: t.Optional(
      t.UnionEnum(['LEGACY_BIOS', 'UEFI'], {
        description: 'Update Launch configuration boot mode request.',
        default: undefined,
      }),
    ),
    copyPrivateIp: t.Optional(
      t.Boolean({ description: 'Update Launch configuration copy Private IP request.' }),
    ),
    copyTags: t.Optional(
      t.Boolean({ description: 'Update Launch configuration copy Tags request.' }),
    ),
    enableMapAutoTagging: t.Optional(t.Boolean({ description: 'Enable map auto tagging.' })),
    launchDisposition: t.Optional(
      t.UnionEnum(['STOPPED', 'STARTED'], {
        description: 'Update Launch configuration launch disposition request.',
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
        description: 'Launch configuration map auto tagging MPE ID.',
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description: 'Update Launch configuration name request.',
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
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'Update Launch configuration by Source Server ID request.',
    }),
    targetInstanceTypeRightSizingMethod: t.Optional(
      t.UnionEnum(['NONE', 'BASIC'], {
        description: 'Update Launch configuration Target instance right sizing request.',
        default: undefined,
      }),
    ),
  }),
} as const

export type UpdatelaunchconfigurationModel = {
  [k in keyof typeof UpdatelaunchconfigurationModel]: UnwrapSchema<
    (typeof UpdatelaunchconfigurationModel)[k]
  >
}
