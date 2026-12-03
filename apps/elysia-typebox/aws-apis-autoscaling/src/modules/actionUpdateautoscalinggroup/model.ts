import { t, type UnwrapSchema } from 'elysia'
import {
  InstancesDistributionSchema,
  LaunchTemplateSchema,
  LaunchTemplateNameSchema,
  XmlStringMaxLen255Schema,
} from '../../components/schemas'

export const ActionUpdateautoscalinggroupModel = {
  GET_UpdateAutoScalingGroupQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    LaunchConfigurationName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    LaunchTemplate: t.Optional(
      t.ObjectString(
        {
          LaunchTemplateId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
          LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
          Version: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
        },
        {
          description:
            'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        },
      ),
    ),
    MixedInstancesPolicy: t.Optional(
      t.ObjectString(
        {
          LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSchema, t.Unknown()])),
          InstancesDistribution: t.Optional(
            t.Intersect([InstancesDistributionSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        },
      ),
    ),
    MinSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MaxSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DesiredCapacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DefaultCooldown: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    AvailabilityZones: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }))),
    HealthCheckType: t.Optional(t.String({ minLength: 1, maxLength: 32 })),
    HealthCheckGracePeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PlacementGroup: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    VPCZoneIdentifier: t.Optional(t.String({ minLength: 1, maxLength: 2047 })),
    TerminationPolicies: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 1600 }))),
    NewInstancesProtectedFromScaleIn: t.Optional(t.Boolean()),
    ServiceLinkedRoleARN: t.Optional(t.String({ minLength: 1, maxLength: 1600 })),
    MaxInstanceLifetime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    CapacityRebalance: t.Optional(t.Boolean()),
    Context: t.Optional(t.String()),
    DesiredCapacityType: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    DefaultInstanceWarmup: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('UpdateAutoScalingGroup'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_UpdateAutoScalingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateAutoScalingGroupQuery: t.Object({
    Action: t.Literal('UpdateAutoScalingGroup'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_UpdateAutoScalingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateautoscalinggroupModel = {
  [k in keyof typeof ActionUpdateautoscalinggroupModel]: UnwrapSchema<
    (typeof ActionUpdateautoscalinggroupModel)[k]
  >
}
