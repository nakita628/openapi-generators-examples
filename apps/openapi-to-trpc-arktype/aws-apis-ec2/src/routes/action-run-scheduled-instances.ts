import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
} from '../components'

const t = initTRPC.create()

export const ActionRunScheduledInstancesRouter = t.router({
  getActionRunScheduledInstances: t.procedure
    .input(
      type({
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        'InstanceCount?': 'number.integer',
        LaunchSpecification: type({
          'BlockDeviceMappings?': type(ScheduledInstancesBlockDeviceMappingSetSchema).and(
            type('unknown').describe('The block device mapping entries.'),
          ),
          'EbsOptimized?': type(BooleanSchema).and(
            type('unknown').describe(
              "<p>Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.</p> <p>Default: <code>false</code> </p>",
            ),
          ),
          'IamInstanceProfile?': type(ScheduledInstancesIamInstanceProfileSchema).and(
            type('unknown').describe('The IAM instance profile.'),
          ),
          ImageId: type(ImageIdSchema).and(
            type('unknown').describe('The ID of the Amazon Machine Image (AMI).'),
          ),
          'InstanceType?': type(StringSchema).and(type('unknown').describe('The instance type.')),
          'KernelId?': type(KernelIdSchema).and(type('unknown').describe('The ID of the kernel.')),
          'KeyName?': type(KeyPairNameSchema).and(
            type('unknown').describe('The name of the key pair.'),
          ),
          'Monitoring?': type(ScheduledInstancesMonitoringSchema).and(
            type('unknown').describe('Enable or disable monitoring for the instances.'),
          ),
          'NetworkInterfaces?': type(ScheduledInstancesNetworkInterfaceSetSchema).and(
            type('unknown').describe('The network interfaces.'),
          ),
          'Placement?': type(ScheduledInstancesPlacementSchema).and(
            type('unknown').describe('The placement information.'),
          ),
          'RamdiskId?': type(RamdiskIdSchema).and(
            type('unknown').describe('The ID of the RAM disk.'),
          ),
          'SecurityGroupIds?': type(ScheduledInstancesSecurityGroupIdSetSchema).and(
            type('unknown').describe('The IDs of the security groups.'),
          ),
          'SubnetId?': type(SubnetIdSchema).and(
            type('unknown').describe('The ID of the subnet in which to launch the instances.'),
          ),
          'UserData?': type(StringSchema).and(
            type('unknown').describe('The base64-encoded MIME user data.'),
          ),
        }).describe(
          '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
        ),
        ScheduledInstanceId: 'string',
        Action: "'RunScheduledInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRunScheduledInstances: t.procedure
    .input(type({ Action: "'RunScheduledInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
