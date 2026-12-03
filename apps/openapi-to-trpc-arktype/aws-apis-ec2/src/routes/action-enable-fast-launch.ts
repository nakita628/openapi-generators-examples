import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IntegerSchema, LaunchTemplateIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableFastLaunchRouter = t.router({
  getActionEnableFastLaunch: t.procedure
    .input(
      type({
        ImageId: 'string',
        'ResourceType?': 'string',
        'SnapshotConfiguration?': type({
          'TargetResourceCount?': type(IntegerSchema).and(
            type('unknown').describe(
              'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
            ),
          ),
        }).describe(
          'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
        ),
        'LaunchTemplate?': type({
          'LaunchTemplateId?': type(LaunchTemplateIdSchema).and(
            type('unknown').describe(
              'The ID of the launch template to use for faster launching for a Windows AMI.',
            ),
          ),
          'LaunchTemplateName?': type(StringSchema).and(
            type('unknown').describe(
              'The name of the launch template to use for faster launching for a Windows AMI.',
            ),
          ),
          Version: type(StringSchema).and(
            type('unknown').describe(
              'The version of the launch template to use for faster launching for a Windows AMI.',
            ),
          ),
        }).describe(
          '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
        ),
        'MaxParallelLaunches?': 'number.integer',
        'DryRun?': 'boolean',
        Action: "'EnableFastLaunch'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableFastLaunch: t.procedure
    .input(type({ Action: "'EnableFastLaunch'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
