import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  KernelIdSchema,
  ImageIdSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  NetworkInterfaceIdSchema,
  SnapshotIdSchema,
  RunScheduledInstancesResultSchema,
  ScheduledInstancesIamInstanceProfileSchema,
  ScheduledInstancesPlacementSchema,
  ScheduledInstancesIpv6AddressSchema,
} from '../components'

export const actionRunScheduledInstancesHandler = new Hono()
  .get(
    '/#Action=RunScheduledInstances',
    describeRoute({
      operationId: 'GET_RunScheduledInstances',
      description:
        '<p>Launches the specified Scheduled Instances.</p> <p>Before you can launch a Scheduled Instance, you must purchase it and obtain an identifier using <a>PurchaseScheduledInstances</a>.</p> <p>You must launch a Scheduled Instance during its scheduled time period. You can\'t stop or reboot a Scheduled Instance, but you can terminate it as needed. If you terminate a Scheduled Instance before the current scheduled time period ends, you can launch it again after a few minutes. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-scheduled-instances.html">Scheduled Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RunScheduledInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        InstanceCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        LaunchSpecification: z
          .object({
            BlockDeviceMappings: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.intersection(
                      z
                        .object({
                          DeviceName: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).',
                                }),
                            )
                            .exactOptional(),
                          Ebs: z
                            .intersection(
                              z
                                .object({
                                  DeleteOnTermination: z
                                    .intersection(
                                      z.stringbool(),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'Indicates whether the volume is deleted on instance termination.',
                                        }),
                                    )
                                    .exactOptional(),
                                  Encrypted: z
                                    .intersection(
                                      z.stringbool(),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'Indicates whether the volume is encrypted. You can attached encrypted volumes only to instances that support them.',
                                        }),
                                    )
                                    .exactOptional(),
                                  Iops: z
                                    .intersection(
                                      z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>The number of I/O operations per second (IOPS) to provision for an <code>io1</code> or <code>io2</code> volume, with a maximum ratio of 50 IOPS/GiB for <code>io1</code>, and 500 IOPS/GiB for <code>io2</code>. Range is 100 to 64,000 IOPS for volumes in most Regions. Maximum IOPS of 64,000 is guaranteed only on <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>This parameter is valid only for Provisioned IOPS SSD (<code>io1</code> and <code>io2</code>) volumes.</p>',
                                        }),
                                    )
                                    .exactOptional(),
                                  SnapshotId: z
                                    .intersection(
                                      SnapshotIdSchema,
                                      z.any().meta({ description: 'The ID of the snapshot.' }),
                                    )
                                    .exactOptional(),
                                  VolumeSize: z
                                    .intersection(
                                      z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            "<p>The size of the volume, in GiB.</p> <p>Default: If you're creating the volume from a snapshot and don't specify a volume size, the default is the snapshot size.</p>",
                                        }),
                                    )
                                    .exactOptional(),
                                  VolumeType: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>The volume type. <code>gp2</code> for General Purpose SSD, <code>io1</code> or <code> io2</code> for Provisioned IOPS SSD, Throughput Optimized HDD for <code>st1</code>, Cold HDD for <code>sc1</code>, or <code>standard</code> for Magnetic.</p> <p>Default: <code>gp2</code> </p>',
                                        }),
                                    )
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Describes an EBS volume for a Scheduled Instance.',
                                }),
                              z
                                .any()
                                .meta({
                                  description:
                                    'Parameters used to set up EBS volumes automatically when the instance is launched.',
                                }),
                            )
                            .exactOptional(),
                          NoDevice: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'To omit the device from the block device mapping, specify an empty string.',
                                }),
                            )
                            .exactOptional(),
                          VirtualName: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with two available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Describes a block device mapping for a Scheduled Instance.',
                        }),
                      z.any(),
                    ),
                  ),
                ),
                z.any().meta({ description: 'The block device mapping entries.' }),
              )
              .exactOptional(),
            EbsOptimized: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      "<p>Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.</p> <p>Default: <code>false</code> </p>",
                  }),
              )
              .exactOptional(),
            IamInstanceProfile: z
              .intersection(
                ScheduledInstancesIamInstanceProfileSchema,
                z.any().meta({ description: 'The IAM instance profile.' }),
              )
              .exactOptional(),
            ImageId: z.intersection(
              ImageIdSchema,
              z.any().meta({ description: 'The ID of the Amazon Machine Image (AMI).' }),
            ),
            InstanceType: z
              .intersection(StringSchema, z.any().meta({ description: 'The instance type.' }))
              .exactOptional(),
            KernelId: z
              .intersection(KernelIdSchema, z.any().meta({ description: 'The ID of the kernel.' }))
              .exactOptional(),
            KeyName: z
              .intersection(
                KeyPairNameSchema,
                z.any().meta({ description: 'The name of the key pair.' }),
              )
              .exactOptional(),
            Monitoring: z
              .intersection(
                z
                  .object({
                    Enabled: z
                      .intersection(
                        z.stringbool(),
                        z.any().meta({ description: 'Indicates whether monitoring is enabled.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Describes whether monitoring is enabled for a Scheduled Instance.',
                  }),
                z.any().meta({ description: 'Enable or disable monitoring for the instances.' }),
              )
              .exactOptional(),
            NetworkInterfaces: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.intersection(
                      z
                        .object({
                          AssociatePublicIpAddress: z
                            .intersection(
                              z.stringbool(),
                              z
                                .any()
                                .meta({
                                  description:
                                    'Indicates whether to assign a public IPv4 address to instances launched in a VPC. The public IPv4 address can only be assigned to a network interface for eth0, and can only be assigned to a new network interface, not an existing one. You cannot specify more than one network interface in the request. If launching into a default subnet, the default value is <code>true</code>.',
                                }),
                            )
                            .exactOptional(),
                          DeleteOnTermination: z
                            .intersection(
                              z.stringbool(),
                              z
                                .any()
                                .meta({
                                  description:
                                    'Indicates whether to delete the interface when the instance is terminated.',
                                }),
                            )
                            .exactOptional(),
                          Description: z
                            .intersection(
                              StringSchema,
                              z.any().meta({ description: 'The description.' }),
                            )
                            .exactOptional(),
                          DeviceIndex: z
                            .intersection(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    'The index of the device for the network interface attachment.',
                                }),
                            )
                            .exactOptional(),
                          Groups: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.intersection(SecurityGroupIdSchema, z.any())),
                              ),
                              z.any().meta({ description: 'The IDs of the security groups.' }),
                            )
                            .exactOptional(),
                          Ipv6AddressCount: z
                            .intersection(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    'The number of IPv6 addresses to assign to the network interface. The IPv6 addresses are automatically selected from the subnet range.',
                                }),
                            )
                            .exactOptional(),
                          Ipv6Addresses: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.intersection(ScheduledInstancesIpv6AddressSchema, z.any()),
                                ),
                              ),
                              z
                                .any()
                                .meta({
                                  description: 'The specific IPv6 addresses from the subnet range.',
                                }),
                            )
                            .exactOptional(),
                          NetworkInterfaceId: z
                            .intersection(
                              NetworkInterfaceIdSchema,
                              z.any().meta({ description: 'The ID of the network interface.' }),
                            )
                            .exactOptional(),
                          PrivateIpAddress: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The IPv4 address of the network interface within the subnet.',
                                }),
                            )
                            .exactOptional(),
                          PrivateIpAddressConfigs: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.intersection(
                                    z
                                      .object({
                                        Primary: z
                                          .intersection(
                                            z.stringbool(),
                                            z
                                              .any()
                                              .meta({
                                                description:
                                                  'Indicates whether this is a primary IPv4 address. Otherwise, this is a secondary IPv4 address.',
                                              }),
                                          )
                                          .exactOptional(),
                                        PrivateIpAddress: z
                                          .intersection(
                                            StringSchema,
                                            z.any().meta({ description: 'The IPv4 address.' }),
                                          )
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Describes a private IPv4 address for a Scheduled Instance.',
                                      }),
                                    z.any(),
                                  ),
                                ),
                              ),
                              z.any().meta({ description: 'The private IPv4 addresses.' }),
                            )
                            .exactOptional(),
                          SecondaryPrivateIpAddressCount: z
                            .intersection(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              z
                                .any()
                                .meta({
                                  description: 'The number of secondary private IPv4 addresses.',
                                }),
                            )
                            .exactOptional(),
                          SubnetId: z
                            .intersection(
                              SubnetIdSchema,
                              z.any().meta({ description: 'The ID of the subnet.' }),
                            )
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Describes a network interface for a Scheduled Instance.',
                        }),
                      z.any(),
                    ),
                  ),
                ),
                z.any().meta({ description: 'The network interfaces.' }),
              )
              .exactOptional(),
            Placement: z
              .intersection(
                ScheduledInstancesPlacementSchema,
                z.any().meta({ description: 'The placement information.' }),
              )
              .exactOptional(),
            RamdiskId: z
              .intersection(
                RamdiskIdSchema,
                z.any().meta({ description: 'The ID of the RAM disk.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(SecurityGroupIdSchema, z.any())),
                ),
                z.any().meta({ description: 'The IDs of the security groups.' }),
              )
              .exactOptional(),
            SubnetId: z
              .intersection(
                SubnetIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the subnet in which to launch the instances.' }),
              )
              .exactOptional(),
            UserData: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The base64-encoded MIME user data.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
          }),
        ScheduledInstanceId: z.string(),
        Action: z.literal('RunScheduledInstances'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RunScheduledInstances',
    describeRoute({
      operationId: 'POST_RunScheduledInstances',
      description:
        '<p>Launches the specified Scheduled Instances.</p> <p>Before you can launch a Scheduled Instance, you must purchase it and obtain an identifier using <a>PurchaseScheduledInstances</a>.</p> <p>You must launch a Scheduled Instance during its scheduled time period. You can\'t stop or reboot a Scheduled Instance, but you can terminate it as needed. If you terminate a Scheduled Instance before the current scheduled time period ends, you can launch it again after a few minutes. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-scheduled-instances.html">Scheduled Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RunScheduledInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RunScheduledInstances'), Version: z.literal('2016-11-15') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
