import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlockDeviceMappingSchema,
  InstanceMetadataEndpointStateSchema,
  InstanceMetadataHttpPutResponseHopLimitSchema,
  InstanceMetadataHttpTokensStateSchema,
  MonitoringEnabledSchema,
  XmlStringMaxLen255Schema,
  XmlStringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateLaunchConfigurationRouter = t.router({
  getActionCreateLaunchConfiguration: t.procedure
    .input(
      type({
        LaunchConfigurationName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'ImageId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'KeyName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'SecurityGroups?': type(XmlStringSchema).array(),
        'ClassicLinkVPCId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'ClassicLinkVPCSecurityGroups?': type(XmlStringMaxLen255Schema).array(),
        'UserData?': type('string').narrow(
          (data, ctx) => [...data].length <= 21847 || ctx.mustBe('at most 21847 characters'),
        ),
        'InstanceId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'InstanceType?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'KernelId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'RamdiskId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'BlockDeviceMappings?': type(BlockDeviceMappingSchema).array(),
        'InstanceMonitoring?': type({
          'Enabled?': type(MonitoringEnabledSchema).and(
            type('unknown').describe(
              'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
            ),
          ),
        }).describe(
          'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
        ),
        'SpotPrice?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'IamInstanceProfile?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'EbsOptimized?': 'boolean',
        'AssociatePublicIpAddress?': 'boolean',
        'PlacementTenancy?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'MetadataOptions?': type({
          'HttpTokens?': type(InstanceMetadataHttpTokensStateSchema).and(
            type('unknown').describe(
              '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
            ),
          ),
          'HttpPutResponseHopLimit?': type(InstanceMetadataHttpPutResponseHopLimitSchema).and(
            type('unknown').describe(
              '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
            ),
          ),
          'HttpEndpoint?': type(InstanceMetadataEndpointStateSchema).and(
            type('unknown').describe(
              '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
            ),
          ),
        }).describe(
          'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
        Action: "'CreateLaunchConfiguration'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLaunchConfiguration: t.procedure
    .input(type({ Action: "'CreateLaunchConfiguration'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
