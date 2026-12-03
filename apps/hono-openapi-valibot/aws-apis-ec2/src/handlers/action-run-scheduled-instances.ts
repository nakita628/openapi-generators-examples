import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        InstanceCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        LaunchSpecification: v.pipe(
          v.object({
            BlockDeviceMappings: v.optional(
              v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.intersect([
                      v.pipe(
                        v.partial(
                          v.object({
                            DeviceName: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  'The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).',
                                ),
                              ),
                            ]),
                            Ebs: v.intersect([
                              v.pipe(
                                v.partial(
                                  v.object({
                                    DeleteOnTermination: v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'Indicates whether the volume is deleted on instance termination.',
                                        ),
                                      ),
                                    ]),
                                    Encrypted: v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'Indicates whether the volume is encrypted. You can attached encrypted volumes only to instances that support them.',
                                        ),
                                      ),
                                    ]),
                                    Iops: v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          '<p>The number of I/O operations per second (IOPS) to provision for an <code>io1</code> or <code>io2</code> volume, with a maximum ratio of 50 IOPS/GiB for <code>io1</code>, and 500 IOPS/GiB for <code>io2</code>. Range is 100 to 64,000 IOPS for volumes in most Regions. Maximum IOPS of 64,000 is guaranteed only on <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>This parameter is valid only for Provisioned IOPS SSD (<code>io1</code> and <code>io2</code>) volumes.</p>',
                                        ),
                                      ),
                                    ]),
                                    SnapshotId: v.intersect([
                                      SnapshotIdSchema,
                                      v.pipe(v.any(), v.description('The ID of the snapshot.')),
                                    ]),
                                    VolumeSize: v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          "<p>The size of the volume, in GiB.</p> <p>Default: If you're creating the volume from a snapshot and don't specify a volume size, the default is the snapshot size.</p>",
                                        ),
                                      ),
                                    ]),
                                    VolumeType: v.intersect([
                                      StringSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          '<p>The volume type. <code>gp2</code> for General Purpose SSD, <code>io1</code> or <code> io2</code> for Provisioned IOPS SSD, Throughput Optimized HDD for <code>st1</code>, Cold HDD for <code>sc1</code>, or <code>standard</code> for Magnetic.</p> <p>Default: <code>gp2</code> </p>',
                                        ),
                                      ),
                                    ]),
                                  }),
                                ),
                                v.description('Describes an EBS volume for a Scheduled Instance.'),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'Parameters used to set up EBS volumes automatically when the instance is launched.',
                                ),
                              ),
                            ]),
                            NoDevice: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  'To omit the device from the block device mapping, specify an empty string.',
                                ),
                              ),
                            ]),
                            VirtualName: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with two available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>',
                                ),
                              ),
                            ]),
                          }),
                        ),
                        v.description('Describes a block device mapping for a Scheduled Instance.'),
                      ),
                      v.any(),
                    ]),
                  ),
                ),
                v.pipe(v.any(), v.description('The block device mapping entries.')),
              ]),
            ),
            EbsOptimized: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.</p> <p>Default: <code>false</code> </p>",
                  ),
                ),
              ]),
            ),
            IamInstanceProfile: v.optional(
              v.intersect([
                ScheduledInstancesIamInstanceProfileSchema,
                v.pipe(v.any(), v.description('The IAM instance profile.')),
              ]),
            ),
            ImageId: v.intersect([
              ImageIdSchema,
              v.pipe(v.any(), v.description('The ID of the Amazon Machine Image (AMI).')),
            ]),
            InstanceType: v.optional(
              v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance type.'))]),
            ),
            KernelId: v.optional(
              v.intersect([
                KernelIdSchema,
                v.pipe(v.any(), v.description('The ID of the kernel.')),
              ]),
            ),
            KeyName: v.optional(
              v.intersect([
                KeyPairNameSchema,
                v.pipe(v.any(), v.description('The name of the key pair.')),
              ]),
            ),
            Monitoring: v.optional(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      Enabled: v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.pipe(v.any(), v.description('Indicates whether monitoring is enabled.')),
                      ]),
                    }),
                  ),
                  v.description(
                    'Describes whether monitoring is enabled for a Scheduled Instance.',
                  ),
                ),
                v.pipe(v.any(), v.description('Enable or disable monitoring for the instances.')),
              ]),
            ),
            NetworkInterfaces: v.optional(
              v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.intersect([
                      v.pipe(
                        v.partial(
                          v.object({
                            AssociatePublicIpAddress: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'Indicates whether to assign a public IPv4 address to instances launched in a VPC. The public IPv4 address can only be assigned to a network interface for eth0, and can only be assigned to a new network interface, not an existing one. You cannot specify more than one network interface in the request. If launching into a default subnet, the default value is <code>true</code>.',
                                ),
                              ),
                            ]),
                            DeleteOnTermination: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'Indicates whether to delete the interface when the instance is terminated.',
                                ),
                              ),
                            ]),
                            Description: v.intersect([
                              StringSchema,
                              v.pipe(v.any(), v.description('The description.')),
                            ]),
                            DeviceIndex: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'The index of the device for the network interface attachment.',
                                ),
                              ),
                            ]),
                            Groups: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
                              ),
                              v.pipe(v.any(), v.description('The IDs of the security groups.')),
                            ]),
                            Ipv6AddressCount: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'The number of IPv6 addresses to assign to the network interface. The IPv6 addresses are automatically selected from the subnet range.',
                                ),
                              ),
                            ]),
                            Ipv6Addresses: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.intersect([ScheduledInstancesIpv6AddressSchema, v.any()]),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description('The specific IPv6 addresses from the subnet range.'),
                              ),
                            ]),
                            NetworkInterfaceId: v.intersect([
                              NetworkInterfaceIdSchema,
                              v.pipe(v.any(), v.description('The ID of the network interface.')),
                            ]),
                            PrivateIpAddress: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  'The IPv4 address of the network interface within the subnet.',
                                ),
                              ),
                            ]),
                            PrivateIpAddressConfigs: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          Primary: v.intersect([
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            v.pipe(
                                              v.any(),
                                              v.description(
                                                'Indicates whether this is a primary IPv4 address. Otherwise, this is a secondary IPv4 address.',
                                              ),
                                            ),
                                          ]),
                                          PrivateIpAddress: v.intersect([
                                            StringSchema,
                                            v.pipe(v.any(), v.description('The IPv4 address.')),
                                          ]),
                                        }),
                                      ),
                                      v.description(
                                        'Describes a private IPv4 address for a Scheduled Instance.',
                                      ),
                                    ),
                                    v.any(),
                                  ]),
                                ),
                              ),
                              v.pipe(v.any(), v.description('The private IPv4 addresses.')),
                            ]),
                            SecondaryPrivateIpAddressCount: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description('The number of secondary private IPv4 addresses.'),
                              ),
                            ]),
                            SubnetId: v.intersect([
                              SubnetIdSchema,
                              v.pipe(v.any(), v.description('The ID of the subnet.')),
                            ]),
                          }),
                        ),
                        v.description('Describes a network interface for a Scheduled Instance.'),
                      ),
                      v.any(),
                    ]),
                  ),
                ),
                v.pipe(v.any(), v.description('The network interfaces.')),
              ]),
            ),
            Placement: v.optional(
              v.intersect([
                ScheduledInstancesPlacementSchema,
                v.pipe(v.any(), v.description('The placement information.')),
              ]),
            ),
            RamdiskId: v.optional(
              v.intersect([
                RamdiskIdSchema,
                v.pipe(v.any(), v.description('The ID of the RAM disk.')),
              ]),
            ),
            SecurityGroupIds: v.optional(
              v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
                ),
                v.pipe(v.any(), v.description('The IDs of the security groups.')),
              ]),
            ),
            SubnetId: v.optional(
              v.intersect([
                SubnetIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the subnet in which to launch the instances.'),
                ),
              ]),
            ),
            UserData: v.optional(
              v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The base64-encoded MIME user data.')),
              ]),
            ),
          }),
          v.description(
            '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
          ),
        ),
        ScheduledInstanceId: v.string(),
        Action: v.literal('RunScheduledInstances'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('RunScheduledInstances'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
