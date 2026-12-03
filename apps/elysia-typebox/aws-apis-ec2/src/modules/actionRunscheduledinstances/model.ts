import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  ImageIdSchema,
  KernelIdSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  ScheduledInstancesBlockDeviceMappingSetSchema,
  ScheduledInstancesIamInstanceProfileSchema,
  ScheduledInstancesMonitoringSchema,
  ScheduledInstancesNetworkInterfaceSetSchema,
  ScheduledInstancesPlacementSchema,
  ScheduledInstancesSecurityGroupIdSetSchema,
  StringSchema,
  SubnetIdSchema,
} from '../../components/schemas'

export const ActionRunscheduledinstancesModel = {
  GET_RunScheduledInstancesQuery: t.Object({
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    InstanceCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    LaunchSpecification: t.ObjectString(
      {
        BlockDeviceMappings: t.Optional(
          t.Intersect([ScheduledInstancesBlockDeviceMappingSetSchema, t.Unknown()]),
        ),
        EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        IamInstanceProfile: t.Optional(
          t.Intersect([ScheduledInstancesIamInstanceProfileSchema, t.Unknown()]),
        ),
        ImageId: t.Intersect([ImageIdSchema, t.Unknown()]),
        InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        KernelId: t.Optional(t.Intersect([KernelIdSchema, t.Unknown()])),
        KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
        Monitoring: t.Optional(t.Intersect([ScheduledInstancesMonitoringSchema, t.Unknown()])),
        NetworkInterfaces: t.Optional(
          t.Intersect([ScheduledInstancesNetworkInterfaceSetSchema, t.Unknown()]),
        ),
        Placement: t.Optional(t.Intersect([ScheduledInstancesPlacementSchema, t.Unknown()])),
        RamdiskId: t.Optional(t.Intersect([RamdiskIdSchema, t.Unknown()])),
        SecurityGroupIds: t.Optional(
          t.Intersect([ScheduledInstancesSecurityGroupIdSetSchema, t.Unknown()]),
        ),
        SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
        UserData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
      },
    ),
    ScheduledInstanceId: t.String(),
    Action: t.Literal('RunScheduledInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RunScheduledInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RunScheduledInstancesQuery: t.Object({
    Action: t.Literal('RunScheduledInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RunScheduledInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRunscheduledinstancesModel = {
  [k in keyof typeof ActionRunscheduledinstancesModel]: UnwrapSchema<
    (typeof ActionRunscheduledinstancesModel)[k]
  >
}
