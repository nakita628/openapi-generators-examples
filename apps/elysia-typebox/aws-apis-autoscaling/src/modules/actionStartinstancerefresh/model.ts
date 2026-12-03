import { t, type UnwrapSchema } from 'elysia'
import {
  AlarmSpecificationSchema,
  AutoRollbackSchema,
  CheckpointDelaySchema,
  CheckpointPercentagesSchema,
  IntPercentSchema,
  LaunchTemplateSpecificationSchema,
  MixedInstancesPolicySchema,
  RefreshInstanceWarmupSchema,
  ScaleInProtectedInstancesSchema,
  SkipMatchingSchema,
  StandbyInstancesSchema,
} from '../../components/schemas'

export const ActionStartinstancerefreshModel = {
  GET_StartInstanceRefreshQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    Strategy: t.Optional(t.Literal('Rolling')),
    DesiredConfiguration: t.Optional(
      t.ObjectString(
        {
          LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
          MixedInstancesPolicy: t.Optional(t.Intersect([MixedInstancesPolicySchema, t.Unknown()])),
        },
        {
          description:
            '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
        },
      ),
    ),
    Preferences: t.Optional(
      t.ObjectString(
        {
          MinHealthyPercentage: t.Optional(t.Intersect([IntPercentSchema, t.Unknown()])),
          InstanceWarmup: t.Optional(t.Intersect([RefreshInstanceWarmupSchema, t.Unknown()])),
          CheckpointPercentages: t.Optional(
            t.Intersect([CheckpointPercentagesSchema, t.Unknown()]),
          ),
          CheckpointDelay: t.Optional(t.Intersect([CheckpointDelaySchema, t.Unknown()])),
          SkipMatching: t.Optional(t.Intersect([SkipMatchingSchema, t.Unknown()])),
          AutoRollback: t.Optional(t.Intersect([AutoRollbackSchema, t.Unknown()])),
          ScaleInProtectedInstances: t.Optional(
            t.Intersect([ScaleInProtectedInstancesSchema, t.Unknown()]),
          ),
          StandbyInstances: t.Optional(t.Intersect([StandbyInstancesSchema, t.Unknown()])),
          AlarmSpecification: t.Optional(t.Intersect([AlarmSpecificationSchema, t.Unknown()])),
        },
        { description: 'Describes the preferences for an instance refresh.' },
      ),
    ),
    Action: t.Literal('StartInstanceRefresh'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_StartInstanceRefreshHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartInstanceRefreshQuery: t.Object({
    Action: t.Literal('StartInstanceRefresh'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_StartInstanceRefreshHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartinstancerefreshModel = {
  [k in keyof typeof ActionStartinstancerefreshModel]: UnwrapSchema<
    (typeof ActionStartinstancerefreshModel)[k]
  >
}
