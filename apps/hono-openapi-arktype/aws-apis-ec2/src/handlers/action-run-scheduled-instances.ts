import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'InstanceCount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        LaunchSpecification: type({
          'BlockDeviceMappings?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type({
                    'DeviceName?': type(StringSchema).and(
                      type('unknown').describe(
                        'The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).',
                      ),
                    ),
                    'Ebs?': type(
                      type({
                        'DeleteOnTermination?': type(
                          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                          ),
                        ).and(
                          type('unknown').describe(
                            'Indicates whether the volume is deleted on instance termination.',
                          ),
                        ),
                        'Encrypted?': type(
                          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                          ),
                        ).and(
                          type('unknown').describe(
                            'Indicates whether the volume is encrypted. You can attached encrypted volumes only to instances that support them.',
                          ),
                        ),
                        'Iops?': type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).and(
                          type('unknown').describe(
                            '<p>The number of I/O operations per second (IOPS) to provision for an <code>io1</code> or <code>io2</code> volume, with a maximum ratio of 50 IOPS/GiB for <code>io1</code>, and 500 IOPS/GiB for <code>io2</code>. Range is 100 to 64,000 IOPS for volumes in most Regions. Maximum IOPS of 64,000 is guaranteed only on <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>This parameter is valid only for Provisioned IOPS SSD (<code>io1</code> and <code>io2</code>) volumes.</p>',
                          ),
                        ),
                        'SnapshotId?': type(SnapshotIdSchema).and(
                          type('unknown').describe('The ID of the snapshot.'),
                        ),
                        'VolumeSize?': type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).and(
                          type('unknown').describe(
                            "<p>The size of the volume, in GiB.</p> <p>Default: If you're creating the volume from a snapshot and don't specify a volume size, the default is the snapshot size.</p>",
                          ),
                        ),
                        'VolumeType?': type(StringSchema).and(
                          type('unknown').describe(
                            '<p>The volume type. <code>gp2</code> for General Purpose SSD, <code>io1</code> or <code> io2</code> for Provisioned IOPS SSD, Throughput Optimized HDD for <code>st1</code>, Cold HDD for <code>sc1</code>, or <code>standard</code> for Magnetic.</p> <p>Default: <code>gp2</code> </p>',
                          ),
                        ),
                      }).describe('Describes an EBS volume for a Scheduled Instance.'),
                    ).and(
                      type('unknown').describe(
                        'Parameters used to set up EBS volumes automatically when the instance is launched.',
                      ),
                    ),
                    'NoDevice?': type(StringSchema).and(
                      type('unknown').describe(
                        'To omit the device from the block device mapping, specify an empty string.',
                      ),
                    ),
                    'VirtualName?': type(StringSchema).and(
                      type('unknown').describe(
                        '<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with two available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>',
                      ),
                    ),
                  }).describe('Describes a block device mapping for a Scheduled Instance.'),
                ).and('unknown'),
              ).array(),
            ),
          ).and(type('unknown').describe('The block device mapping entries.')),
          'EbsOptimized?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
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
          'Monitoring?': type(
            type({
              'Enabled?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(type('unknown').describe('Indicates whether monitoring is enabled.')),
            }).describe('Describes whether monitoring is enabled for a Scheduled Instance.'),
          ).and(type('unknown').describe('Enable or disable monitoring for the instances.')),
          'NetworkInterfaces?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type({
                    'AssociatePublicIpAddress?': type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    ).and(
                      type('unknown').describe(
                        'Indicates whether to assign a public IPv4 address to instances launched in a VPC. The public IPv4 address can only be assigned to a network interface for eth0, and can only be assigned to a new network interface, not an existing one. You cannot specify more than one network interface in the request. If launching into a default subnet, the default value is <code>true</code>.',
                      ),
                    ),
                    'DeleteOnTermination?': type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    ).and(
                      type('unknown').describe(
                        'Indicates whether to delete the interface when the instance is terminated.',
                      ),
                    ),
                    'Description?': type(StringSchema).and(
                      type('unknown').describe('The description.'),
                    ),
                    'DeviceIndex?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe(
                        'The index of the device for the network interface attachment.',
                      ),
                    ),
                    'Groups?': type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type(SecurityGroupIdSchema).and('unknown')).array(),
                      ),
                    ).and(type('unknown').describe('The IDs of the security groups.')),
                    'Ipv6AddressCount?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe(
                        'The number of IPv6 addresses to assign to the network interface. The IPv6 addresses are automatically selected from the subnet range.',
                      ),
                    ),
                    'Ipv6Addresses?': type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type(ScheduledInstancesIpv6AddressSchema).and('unknown')).array(),
                      ),
                    ).and(
                      type('unknown').describe(
                        'The specific IPv6 addresses from the subnet range.',
                      ),
                    ),
                    'NetworkInterfaceId?': type(NetworkInterfaceIdSchema).and(
                      type('unknown').describe('The ID of the network interface.'),
                    ),
                    'PrivateIpAddress?': type(StringSchema).and(
                      type('unknown').describe(
                        'The IPv4 address of the network interface within the subnet.',
                      ),
                    ),
                    'PrivateIpAddressConfigs?': type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type(
                            type({
                              'Primary?': type(
                                type(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                              ).and(
                                type('unknown').describe(
                                  'Indicates whether this is a primary IPv4 address. Otherwise, this is a secondary IPv4 address.',
                                ),
                              ),
                              'PrivateIpAddress?': type(StringSchema).and(
                                type('unknown').describe('The IPv4 address.'),
                              ),
                            }).describe(
                              'Describes a private IPv4 address for a Scheduled Instance.',
                            ),
                          ).and('unknown'),
                        ).array(),
                      ),
                    ).and(type('unknown').describe('The private IPv4 addresses.')),
                    'SecondaryPrivateIpAddressCount?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe('The number of secondary private IPv4 addresses.'),
                    ),
                    'SubnetId?': type(SubnetIdSchema).and(
                      type('unknown').describe('The ID of the subnet.'),
                    ),
                  }).describe('Describes a network interface for a Scheduled Instance.'),
                ).and('unknown'),
              ).array(),
            ),
          ).and(type('unknown').describe('The network interfaces.')),
          'Placement?': type(ScheduledInstancesPlacementSchema).and(
            type('unknown').describe('The placement information.'),
          ),
          'RamdiskId?': type(RamdiskIdSchema).and(
            type('unknown').describe('The ID of the RAM disk.'),
          ),
          'SecurityGroupIds?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(SecurityGroupIdSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('The IDs of the security groups.')),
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
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'RunScheduledInstances'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
