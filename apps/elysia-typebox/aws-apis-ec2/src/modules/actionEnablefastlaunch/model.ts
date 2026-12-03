import { t, type UnwrapSchema } from 'elysia'
import { IntegerSchema, LaunchTemplateIdSchema, StringSchema } from '../../components/schemas'

export const ActionEnablefastlaunchModel = {
  GET_EnableFastLaunchQuery: t.Object({
    ImageId: t.String(),
    ResourceType: t.Optional(t.String()),
    SnapshotConfiguration: t.Optional(
      t.ObjectString(
        { TargetResourceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
        {
          description:
            'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
        },
      ),
    ),
    LaunchTemplate: t.Optional(
      t.ObjectString(
        {
          LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
          LaunchTemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Version: t.Intersect([StringSchema, t.Unknown()]),
        },
        {
          description:
            '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
        },
      ),
    ),
    MaxParallelLaunches: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('EnableFastLaunch'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableFastLaunchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableFastLaunchQuery: t.Object({
    Action: t.Literal('EnableFastLaunch'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableFastLaunchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnablefastlaunchModel = {
  [k in keyof typeof ActionEnablefastlaunchModel]: UnwrapSchema<
    (typeof ActionEnablefastlaunchModel)[k]
  >
}
