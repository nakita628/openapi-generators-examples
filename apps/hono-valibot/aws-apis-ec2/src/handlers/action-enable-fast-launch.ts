import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema, LaunchTemplateIdSchema } from '../components'

export const actionEnableFastLaunchHandler = new Hono()
  .get(
    '/#Action=EnableFastLaunch',
    sValidator(
      'query',
      v.object({
        ImageId: v.string(),
        ResourceType: v.optional(v.string()),
        SnapshotConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TargetResourceCount: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
            ),
          ),
        ),
        LaunchTemplate: v.optional(
          v.pipe(
            v.object({
              LaunchTemplateId: v.optional(
                v.intersect([
                  LaunchTemplateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the launch template to use for faster launching for a Windows AMI.',
                    ),
                  ),
                ]),
              ),
              LaunchTemplateName: v.optional(
                v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the launch template to use for faster launching for a Windows AMI.',
                    ),
                  ),
                ]),
              ),
              Version: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the launch template to use for faster launching for a Windows AMI.',
                  ),
                ),
              ]),
            }),
            v.description(
              '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
            ),
          ),
        ),
        MaxParallelLaunches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('EnableFastLaunch'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableFastLaunch',
    sValidator(
      'query',
      v.object({ Action: v.literal('EnableFastLaunch'), Version: v.literal('2016-11-15') }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
