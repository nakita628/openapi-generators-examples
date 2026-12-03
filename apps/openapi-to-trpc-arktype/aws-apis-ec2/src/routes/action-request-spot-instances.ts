import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
} from '../components'

const t = initTRPC.create()

export const ActionRequestSpotInstancesRouter = t.router({
  getActionRequestSpotInstances: t.procedure
    .input(
      type({
        'AvailabilityZoneGroup?': 'string',
        'BlockDurationMinutes?': 'number.integer',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        'InstanceCount?': 'number.integer',
        'LaunchGroup?': 'string',
        'LaunchSpecification?': type({
          'SecurityGroupIds?': type(RequestSpotLaunchSpecificationSecurityGroupIdListSchema).and(
            type('unknown').describe('One or more security group IDs.'),
          ),
          'SecurityGroups?': type(RequestSpotLaunchSpecificationSecurityGroupListSchema).and(
            type('unknown').describe(
              'One or more security groups. When requesting instances in a VPC, you must specify the IDs of the security groups. When requesting instances in EC2-Classic, you can specify the names or the IDs of the security groups.',
            ),
          ),
          'AddressingType?': type(StringSchema).and(type('unknown').describe('Deprecated.')),
          'BlockDeviceMappings?': type(BlockDeviceMappingListSchema).and(
            type('unknown').describe(
              "One or more block device mapping entries. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume encryption status.",
            ),
          ),
          'EbsOptimized?': type(BooleanSchema).and(
            type('unknown').describe(
              "<p>Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p> <p>Default: <code>false</code> </p>",
            ),
          ),
          'IamInstanceProfile?': type(IamInstanceProfileSpecificationSchema).and(
            type('unknown').describe('The IAM instance profile.'),
          ),
          'ImageId?': type(ImageIdSchema).and(type('unknown').describe('The ID of the AMI.')),
          'InstanceType?': type(InstanceTypeSchema).and(
            type('unknown').describe('The instance type. Only one instance type can be specified.'),
          ),
          'KernelId?': type(KernelIdSchema).and(type('unknown').describe('The ID of the kernel.')),
          'KeyName?': type(KeyPairNameSchema).and(
            type('unknown').describe('The name of the key pair.'),
          ),
          'Monitoring?': type(RunInstancesMonitoringEnabledSchema).and(
            type('unknown').describe(
              '<p>Indicates whether basic or detailed monitoring is enabled for the instance.</p> <p>Default: Disabled</p>',
            ),
          ),
          'NetworkInterfaces?': type(InstanceNetworkInterfaceSpecificationListSchema).and(
            type('unknown').describe(
              'One or more network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network interface.',
            ),
          ),
          'Placement?': type(SpotPlacementSchema).and(
            type('unknown').describe('The placement information for the instance.'),
          ),
          'RamdiskId?': type(RamdiskIdSchema).and(
            type('unknown').describe('The ID of the RAM disk.'),
          ),
          'SubnetId?': type(SubnetIdSchema).and(
            type('unknown').describe('The ID of the subnet in which to launch the instance.'),
          ),
          'UserData?': type(SensitiveUserDataSchema).and(
            type('unknown').describe(
              'The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.',
            ),
          ),
        }).describe('Describes the launch specification for an instance.'),
        'SpotPrice?': 'string',
        'Type?': "'one-time' | 'persistent'",
        'ValidFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ValidUntil?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'InstanceInterruptionBehavior?': "'hibernate' | 'stop' | 'terminate'",
        Action: "'RequestSpotInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRequestSpotInstances: t.procedure
    .input(type({ Action: "'RequestSpotInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
