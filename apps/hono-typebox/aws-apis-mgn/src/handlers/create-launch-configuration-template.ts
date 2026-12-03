import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  PositiveIntegerSchema,
  VolumeTypeSchema,
  BooleanSchema,
  CloudWatchLogGroupNameSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  BoundedStringSchema,
  SsmDocumentsSchema,
} from '../components'

export const createLaunchConfigurationTemplateHandler = new Hono().post(
  '/CreateLaunchConfigurationTemplate',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      associatePublicIpAddress: Type.Optional(
        Type.Boolean({ description: 'Associate public Ip address.' }),
      ),
      bootMode: Type.Optional(
        Type.Union([Type.Literal('LEGACY_BIOS'), Type.Literal('UEFI')], {
          description: 'Launch configuration template boot mode.',
        }),
      ),
      copyPrivateIp: Type.Optional(Type.Boolean({ description: 'Copy private Ip.' })),
      copyTags: Type.Optional(Type.Boolean({ description: 'Copy tags.' })),
      enableMapAutoTagging: Type.Optional(
        Type.Boolean({ description: 'Enable map auto tagging.' }),
      ),
      largeVolumeConf: Type.Optional(
        Type.Object(
          {
            iops: Type.Optional(
              Type.Intersect([
                PositiveIntegerSchema,
                Type.Any({ description: 'Launch template disk iops configuration.' }),
              ]),
            ),
            throughput: Type.Optional(
              Type.Intersect([
                PositiveIntegerSchema,
                Type.Any({ description: 'Launch template disk throughput configuration.' }),
              ]),
            ),
            volumeType: Type.Optional(
              Type.Intersect([
                VolumeTypeSchema,
                Type.Any({ description: 'Launch template disk volume type configuration.' }),
              ]),
            ),
          },
          { description: 'Launch template disk configuration.' },
        ),
      ),
      launchDisposition: Type.Optional(
        Type.Union([Type.Literal('STOPPED'), Type.Literal('STARTED')], {
          description: 'Launch disposition.',
        }),
      ),
      licensing: Type.Optional(
        Type.Object(
          {
            osByol: Type.Optional(
              Type.Intersect([
                BooleanSchema,
                Type.Any({ description: 'Configure BYOL OS licensing.' }),
              ]),
            ),
          },
          { description: 'Configure Licensing.' },
        ),
      ),
      mapAutoTaggingMpeID: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 256,
          description: 'Launch configuration template map auto tagging MPE ID.',
        }),
      ),
      postLaunchActions: Type.Optional(
        Type.Object(
          {
            cloudWatchLogGroupName: Type.Optional(
              Type.Intersect([
                CloudWatchLogGroupNameSchema,
                Type.Any({
                  description: "AWS Systems Manager Command's CloudWatch log group name.",
                }),
              ]),
            ),
            deployment: Type.Optional(
              Type.Intersect([
                PostLaunchActionsDeploymentTypeSchema,
                Type.Any({
                  description:
                    'Deployment type in which AWS Systems Manager Documents will be executed.',
                }),
              ]),
            ),
            s3LogBucket: Type.Optional(
              Type.Intersect([
                S3LogBucketNameSchema,
                Type.Any({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
              ]),
            ),
            s3OutputKeyPrefix: Type.Optional(
              Type.Intersect([
                BoundedStringSchema,
                Type.Any({
                  description: "AWS Systems Manager Command's logs S3 output key prefix.",
                }),
              ]),
            ),
            ssmDocuments: Type.Optional(
              Type.Intersect([
                SsmDocumentsSchema,
                Type.Any({ description: 'AWS Systems Manager Documents.' }),
              ]),
            ),
          },
          { description: 'Post Launch Actions to executed on the Test or Cutover instance.' },
        ),
      ),
      smallVolumeConf: Type.Optional(
        Type.Object(
          {
            iops: Type.Optional(
              Type.Intersect([
                PositiveIntegerSchema,
                Type.Any({ description: 'Launch template disk iops configuration.' }),
              ]),
            ),
            throughput: Type.Optional(
              Type.Intersect([
                PositiveIntegerSchema,
                Type.Any({ description: 'Launch template disk throughput configuration.' }),
              ]),
            ),
            volumeType: Type.Optional(
              Type.Intersect([
                VolumeTypeSchema,
                Type.Any({ description: 'Launch template disk volume type configuration.' }),
              ]),
            ),
          },
          { description: 'Launch template disk configuration.' },
        ),
      ),
      smallVolumeMaxSize: Type.Optional(
        Type.Integer({ minimum: 0, description: 'Small volume maximum size.' }),
      ),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          description:
            'Request to associate tags during creation of a Launch Configuration Template.',
        }),
      ),
      targetInstanceTypeRightSizingMethod: Type.Optional(
        Type.Union([Type.Literal('NONE'), Type.Literal('BASIC')], {
          description: 'Target instance type right-sizing method.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
