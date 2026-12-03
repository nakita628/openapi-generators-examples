import { t, type UnwrapSchema } from 'elysia'
import {
  BlockDeviceMappingListSchema,
  BooleanSchema,
  IamInstanceProfileSpecificationSchema,
  ImageIdSchema,
  InstanceNetworkInterfaceSpecificationListSchema,
  InstanceTypeSchema,
  KernelIdSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  RequestSpotLaunchSpecificationSecurityGroupIdListSchema,
  RequestSpotLaunchSpecificationSecurityGroupListSchema,
  RunInstancesMonitoringEnabledSchema,
  SensitiveUserDataSchema,
  SpotPlacementSchema,
  StringSchema,
  SubnetIdSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionRequestspotinstancesModel = {
  GET_RequestSpotInstancesQuery: t.Object({
    AvailabilityZoneGroup: t.Optional(t.String()),
    BlockDurationMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    InstanceCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    LaunchGroup: t.Optional(t.String()),
    LaunchSpecification: t.Optional(
      t.ObjectString(
        {
          SecurityGroupIds: t.Optional(
            t.Intersect([RequestSpotLaunchSpecificationSecurityGroupIdListSchema, t.Unknown()]),
          ),
          SecurityGroups: t.Optional(
            t.Intersect([RequestSpotLaunchSpecificationSecurityGroupListSchema, t.Unknown()]),
          ),
          AddressingType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingListSchema, t.Unknown()])),
          EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          IamInstanceProfile: t.Optional(
            t.Intersect([IamInstanceProfileSpecificationSchema, t.Unknown()]),
          ),
          ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
          InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
          KernelId: t.Optional(t.Intersect([KernelIdSchema, t.Unknown()])),
          KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
          Monitoring: t.Optional(t.Intersect([RunInstancesMonitoringEnabledSchema, t.Unknown()])),
          NetworkInterfaces: t.Optional(
            t.Intersect([InstanceNetworkInterfaceSpecificationListSchema, t.Unknown()]),
          ),
          Placement: t.Optional(t.Intersect([SpotPlacementSchema, t.Unknown()])),
          RamdiskId: t.Optional(t.Intersect([RamdiskIdSchema, t.Unknown()])),
          SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
          UserData: t.Optional(t.Intersect([SensitiveUserDataSchema, t.Unknown()])),
        },
        { description: 'Describes the launch specification for an instance.' },
      ),
    ),
    SpotPrice: t.Optional(t.String()),
    Type: t.Optional(t.UnionEnum(['one-time', 'persistent'], { default: undefined })),
    ValidFrom: t.Optional(t.Date()),
    ValidUntil: t.Optional(t.Date()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    InstanceInterruptionBehavior: t.Optional(
      t.UnionEnum(['hibernate', 'stop', 'terminate'], { default: undefined }),
    ),
    Action: t.Literal('RequestSpotInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RequestSpotInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RequestSpotInstancesQuery: t.Object({
    Action: t.Literal('RequestSpotInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RequestSpotInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRequestspotinstancesModel = {
  [k in keyof typeof ActionRequestspotinstancesModel]: UnwrapSchema<
    (typeof ActionRequestspotinstancesModel)[k]
  >
}
