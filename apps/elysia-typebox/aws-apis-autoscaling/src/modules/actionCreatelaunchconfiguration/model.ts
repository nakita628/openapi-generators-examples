import { t, type UnwrapSchema } from 'elysia'
import {
  BlockDeviceMappingSchema,
  InstanceMetadataEndpointStateSchema,
  InstanceMetadataHttpPutResponseHopLimitSchema,
  InstanceMetadataHttpTokensStateSchema,
  MonitoringEnabledSchema,
} from '../../components/schemas'

export const ActionCreatelaunchconfigurationModel = {
  GET_CreateLaunchConfigurationQuery: t.Object({
    LaunchConfigurationName: t.String({ minLength: 1, maxLength: 255 }),
    ImageId: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    KeyName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    SecurityGroups: t.Optional(t.Array(t.String())),
    ClassicLinkVPCId: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    ClassicLinkVPCSecurityGroups: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }))),
    UserData: t.Optional(t.String({ maxLength: 21847 })),
    InstanceId: t.Optional(t.String({ minLength: 1, maxLength: 19 })),
    InstanceType: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    KernelId: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    RamdiskId: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    BlockDeviceMappings: t.Optional(t.Array(BlockDeviceMappingSchema)),
    InstanceMonitoring: t.Optional(
      t.ObjectString(
        { Enabled: t.Optional(t.Intersect([MonitoringEnabledSchema, t.Unknown()])) },
        {
          description:
            'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
        },
      ),
    ),
    SpotPrice: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    IamInstanceProfile: t.Optional(t.String({ minLength: 1, maxLength: 1600 })),
    EbsOptimized: t.Optional(t.Boolean()),
    AssociatePublicIpAddress: t.Optional(t.Boolean()),
    PlacementTenancy: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    MetadataOptions: t.Optional(
      t.ObjectString(
        {
          HttpTokens: t.Optional(t.Intersect([InstanceMetadataHttpTokensStateSchema, t.Unknown()])),
          HttpPutResponseHopLimit: t.Optional(
            t.Intersect([InstanceMetadataHttpPutResponseHopLimitSchema, t.Unknown()]),
          ),
          HttpEndpoint: t.Optional(t.Intersect([InstanceMetadataEndpointStateSchema, t.Unknown()])),
        },
        {
          description:
            'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        },
      ),
    ),
    Action: t.Literal('CreateLaunchConfiguration'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_CreateLaunchConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLaunchConfigurationQuery: t.Object({
    Action: t.Literal('CreateLaunchConfiguration'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_CreateLaunchConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatelaunchconfigurationModel = {
  [k in keyof typeof ActionCreatelaunchconfigurationModel]: UnwrapSchema<
    (typeof ActionCreatelaunchconfigurationModel)[k]
  >
}
