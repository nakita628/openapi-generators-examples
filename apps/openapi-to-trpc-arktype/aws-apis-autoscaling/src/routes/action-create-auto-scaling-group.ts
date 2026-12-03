import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstancesDistributionSchema,
  LaunchTemplateNameSchema,
  LaunchTemplateSchema,
  LifecycleHookSpecificationSchema,
  TagSchema,
  TrafficSourceIdentifierSchema,
  XmlStringMaxLen1600Schema,
  XmlStringMaxLen255Schema,
  XmlStringMaxLen511Schema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateAutoScalingGroupRouter = t.router({
  getActionCreateAutoScalingGroup: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'LaunchConfigurationName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'LaunchTemplate?': type({
          'LaunchTemplateId?': type(XmlStringMaxLen255Schema).and(
            type('unknown').describe(
              '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
            ),
          ),
          'LaunchTemplateName?': type(LaunchTemplateNameSchema).and(
            type('unknown').describe(
              '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
            ),
          ),
          'Version?': type(XmlStringMaxLen255Schema).and(
            type('unknown').describe(
              'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
            ),
          ),
        }).describe(
          'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
        'MixedInstancesPolicy?': type({
          'LaunchTemplate?': type(LaunchTemplateSchema).and(
            type('unknown').describe(
              'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
            ),
          ),
          'InstancesDistribution?': type(InstancesDistributionSchema).and(
            type('unknown').describe('The instances distribution.'),
          ),
        }).describe(
          '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
        'InstanceId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        MinSize: 'number.integer',
        MaxSize: 'number.integer',
        'DesiredCapacity?': 'number.integer',
        'DefaultCooldown?': 'number.integer',
        'AvailabilityZones?': type(XmlStringMaxLen255Schema).array(),
        'LoadBalancerNames?': type(XmlStringMaxLen255Schema).array(),
        'TargetGroupARNs?': type(XmlStringMaxLen511Schema).array(),
        'HealthCheckType?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'HealthCheckGracePeriod?': 'number.integer',
        'PlacementGroup?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'VPCZoneIdentifier?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2047 || ctx.mustBe('at most 2047 characters')),
        'TerminationPolicies?': type(XmlStringMaxLen1600Schema).array(),
        'NewInstancesProtectedFromScaleIn?': 'boolean',
        'CapacityRebalance?': 'boolean',
        'LifecycleHookSpecificationList?': type(LifecycleHookSpecificationSchema).array(),
        'Tags?': type(TagSchema).array(),
        'ServiceLinkedRoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'MaxInstanceLifetime?': 'number.integer',
        'Context?': 'string',
        'DesiredCapacityType?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'DefaultInstanceWarmup?': 'number.integer',
        'TrafficSources?': type(TrafficSourceIdentifierSchema).array(),
        Action: "'CreateAutoScalingGroup'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAutoScalingGroup: t.procedure
    .input(type({ Action: "'CreateAutoScalingGroup'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
