import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, LaunchTemplateIdSchema } from '../components'

export const actionEnableFastLaunchHandler = new Hono()
  .get(
    '/#Action=EnableFastLaunch',
    sValidator(
      'query',
      z.object({
        ImageId: z.string(),
        ResourceType: z.string().exactOptional(),
        SnapshotConfiguration: z
          .object({
            TargetResourceCount: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
          })
          .exactOptional(),
        LaunchTemplate: z
          .object({
            LaunchTemplateId: z
              .intersection(
                LaunchTemplateIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ID of the launch template to use for faster launching for a Windows AMI.',
                  }),
              )
              .exactOptional(),
            LaunchTemplateName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the launch template to use for faster launching for a Windows AMI.',
                  }),
              )
              .exactOptional(),
            Version: z.intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The version of the launch template to use for faster launching for a Windows AMI.',
                }),
            ),
          })
          .meta({
            description:
              '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
          })
          .exactOptional(),
        MaxParallelLaunches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('EnableFastLaunch'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableFastLaunch',
    sValidator(
      'query',
      z.object({ Action: z.literal('EnableFastLaunch'), Version: z.literal('2016-11-15') }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
