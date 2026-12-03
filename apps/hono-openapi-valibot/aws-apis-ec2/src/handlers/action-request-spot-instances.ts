import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  KernelIdSchema,
  ImageIdSchema,
  InstanceTypeSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  InstanceIpv6AddressSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
  TagSchema,
  NetworkInterfaceIdSchema,
  SnapshotIdSchema,
  RequestSpotInstancesResultSchema,
  IamInstanceProfileSpecificationSchema,
  SpotPlacementSchema,
  SensitiveUserDataSchema,
  VolumeTypeSchema,
  ResourceTypeSchema,
} from '../components'

export const actionRequestSpotInstancesHandler = new Hono()
  .get(
    '/#Action=RequestSpotInstances',
    describeRoute({
      operationId: 'GET_RequestSpotInstances',
      description:
        '<p>Creates a Spot Instance request.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html">Spot Instance requests</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <important> <p>We strongly discourage using the RequestSpotInstances API because it is a legacy API with no planned investment. For options for requesting Spot Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-best-practices.html#which-spot-request-method-to-use">Which is the best Spot request method to use?</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </important> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RequestSpotInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AvailabilityZoneGroup: v.optional(v.string()),
        BlockDurationMinutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
        LaunchGroup: v.optional(v.string()),
        LaunchSpecification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SecurityGroupIds: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('One or more security group IDs.')),
                ]),
                SecurityGroups: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'One or more security groups. When requesting instances in a VPC, you must specify the IDs of the security groups. When requesting instances in EC2-Classic, you can specify the names or the IDs of the security groups.',
                    ),
                  ),
                ]),
                AddressingType: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Deprecated.')),
                ]),
                BlockDeviceMappings: v.intersect([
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
                              VirtualName: v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    '<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>NVMe instance store volumes are automatically enumerated and assigned a device name. Including them in your block device mapping has no effect.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>',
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
                                            'Indicates whether the EBS volume is deleted on instance termination. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html#preserving-volumes-on-termination">Preserving Amazon EBS volumes on instance termination</a> in the <i>Amazon EC2 User Guide</i>.',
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
                                            '<p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.</p> <p>The following are the supported values for each volume type:</p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> <li> <p> <code>io2</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> and <code>io2</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS.</p> <p>This parameter is required for <code>io1</code> and <code>io2</code> volumes. The default for <code>gp3</code> volumes is 3,000 IOPS. This parameter is not supported for <code>gp2</code>, <code>st1</code>, <code>sc1</code>, or <code>standard</code> volumes.</p>',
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
                                            '<p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. If you specify a snapshot, the default is the snapshot size. You can specify a volume size that is equal to or larger than the snapshot size.</p> <p>The following are the supported volumes sizes for each volume type:</p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>:1-16,384</p> </li> <li> <p> <code>io1</code> and <code>io2</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul>',
                                          ),
                                        ),
                                      ]),
                                      VolumeType: v.intersect([
                                        VolumeTypeSchema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            'The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide</i>. If the volume type is <code>io1</code> or <code>io2</code>, you must specify the IOPS that the volume supports.',
                                          ),
                                        ),
                                      ]),
                                      KmsKeyId: v.intersect([
                                        StringSchema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            '<p>Identifier (key ID, key alias, ID ARN, or alias ARN) for a customer managed CMK under which the EBS volume is encrypted.</p> <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet.html">RequestSpotFleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a>.</p>',
                                          ),
                                        ),
                                      ]),
                                      Throughput: v.intersect([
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
                                            '<p>The throughput that the volume supports, in MiB/s.</p> <p>This parameter is valid only for <code>gp3</code> volumes.</p> <p>Valid Range: Minimum value of 125. Maximum value of 1000.</p>',
                                          ),
                                        ),
                                      ]),
                                      OutpostArn: v.intersect([
                                        StringSchema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            '<p>The ARN of the Outpost on which the snapshot is stored.</p> <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html"> CreateImage</a>.</p>',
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
                                            '<p>Indicates whether the encryption state of an EBS volume is changed while being restored from a backing snapshot. The effect of setting the encryption state to <code>true</code> depends on the volume origin (new or from a snapshot), starting encryption state, ownership, and whether encryption by default is enabled. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-parameters">Amazon EBS encryption</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>In no case can you remove encryption from an encrypted volume.</p> <p>Encrypted volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>.</p> <p>This parameter is not returned by <a>DescribeImageAttribute</a>.</p> <p>For <a>CreateImage</a> and <a>RegisterImage</a>, whether you can include this parameter, and the allowed values differ depending on the type of block device mapping you are creating.</p> <ul> <li> <p>If you are creating a block device mapping for a <b>new (empty) volume</b>, you can include this parameter, and specify either <code>true</code> for an encrypted volume, or <code>false</code> for an unencrypted volume. If you omit this parameter, it defaults to <code>false</code> (unencrypted).</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted or unencrypted snapshot</b>, you must omit this parameter. If you include this parameter, the request will fail, regardless of the value that you specify.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing unencrypted volume</b>, you can include this parameter, but you must specify <code>false</code>. If you specify <code>true</code>, the request will fail. In this case, we recommend that you omit the parameter.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted volume</b>, you can include this parameter, and specify either <code>true</code> or <code>false</code>. However, if you specify <code>false</code>, the parameter is ignored and the block device mapping is always encrypted. In this case, we recommend that you omit the parameter.</p> </li> </ul>',
                                          ),
                                        ),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a block device for an EBS volume.'),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Parameters used to automatically set up EBS volumes when the instance is launched.',
                                  ),
                                ),
                              ]),
                              NoDevice: v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'To omit the device from the block device mapping, specify an empty string. When this property is specified, the device is removed from the block device mapping regardless of the assigned value.',
                                  ),
                                ),
                              ]),
                            }),
                          ),
                          v.description(
                            'Describes a block device mapping, which defines the EBS volumes and instance store volumes to attach to an instance at launch.',
                          ),
                        ),
                        v.any(),
                      ]),
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "One or more block device mapping entries. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume encryption status.",
                    ),
                  ),
                ]),
                EbsOptimized: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p> <p>Default: <code>false</code> </p>",
                    ),
                  ),
                ]),
                IamInstanceProfile: v.intersect([
                  IamInstanceProfileSpecificationSchema,
                  v.pipe(v.any(), v.description('The IAM instance profile.')),
                ]),
                ImageId: v.intersect([
                  ImageIdSchema,
                  v.pipe(v.any(), v.description('The ID of the AMI.')),
                ]),
                InstanceType: v.intersect([
                  InstanceTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The instance type. Only one instance type can be specified.'),
                  ),
                ]),
                KernelId: v.intersect([
                  KernelIdSchema,
                  v.pipe(v.any(), v.description('The ID of the kernel.')),
                ]),
                KeyName: v.intersect([
                  KeyPairNameSchema,
                  v.pipe(v.any(), v.description('The name of the key pair.')),
                ]),
                Monitoring: v.intersect([
                  v.pipe(
                    v.object({
                      Enabled: v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
                          ),
                        ),
                      ]),
                    }),
                    v.description('Describes the monitoring of an instance.'),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicates whether basic or detailed monitoring is enabled for the instance.</p> <p>Default: Disabled</p>',
                    ),
                  ),
                ]),
                NetworkInterfaces: v.intersect([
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
                                    'Indicates whether to assign a public IPv4 address to an instance you launch in a VPC. The public IP address can only be assigned to a network interface for eth0, and can only be assigned to a new network interface, not an existing one. You cannot specify more than one network interface in the request. If launching into a default subnet, the default value is <code>true</code>.',
                                  ),
                                ),
                              ]),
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
                                    'If set to <code>true</code>, the interface is deleted when the instance is terminated. You can specify <code>true</code> only if creating a new network interface when launching an instance.',
                                  ),
                                ),
                              ]),
                              Description: v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The description of the network interface. Applies only if creating a network interface when launching an instance.',
                                  ),
                                ),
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
                                    '<p>The position of the network interface in the attachment order. A primary network interface has a device index of 0.</p> <p>If you specify a network interface when launching an instance, you must specify the device index.</p>',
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
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The IDs of the security groups for the network interface. Applies only if creating a network interface when launching an instance.',
                                  ),
                                ),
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
                                    "A number of IPv6 addresses to assign to the network interface. Amazon EC2 chooses the IPv6 addresses from the range of the subnet. You cannot specify this option and the option to assign specific IPv6 addresses in the same request. You can specify this option if you've specified a minimum number of instances to launch.",
                                  ),
                                ),
                              ]),
                              Ipv6Addresses: v.intersect([
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.intersect([InstanceIpv6AddressSchema, v.any()])),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    "The IPv6 addresses to assign to the network interface. You cannot specify this option and the option to assign a number of IPv6 addresses in the same request. You cannot specify this option if you've specified a minimum number of instances to launch.",
                                  ),
                                ),
                              ]),
                              NetworkInterfaceId: v.intersect([
                                NetworkInterfaceIdSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    '<p>The ID of the network interface.</p> <p>If you are creating a Spot Fleet, omit this parameter because you can’t specify a network interface ID in a launch specification.</p>',
                                  ),
                                ),
                              ]),
                              PrivateIpAddress: v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The private IPv4 address of the network interface. Applies only if creating a network interface when launching an instance. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                  ),
                                ),
                              ]),
                              PrivateIpAddresses: v.intersect([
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
                                                  'Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4 address can be designated as primary.',
                                                ),
                                              ),
                                            ]),
                                            PrivateIpAddress: v.intersect([
                                              StringSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description('The private IPv4 address.'),
                                              ),
                                            ]),
                                          }),
                                        ),
                                        v.description(
                                          'Describes a secondary private IPv4 address for a network interface.',
                                        ),
                                      ),
                                      v.any(),
                                    ]),
                                  ),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The private IPv4 addresses to assign to the network interface. Only one private IPv4 address can be designated as primary. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                  ),
                                ),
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
                                  v.description(
                                    'The number of secondary private IPv4 addresses. You can\'t specify this option and specify more than one private IP address using the private IP addresses option. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                  ),
                                ),
                              ]),
                              SubnetId: v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The ID of the subnet associated with the network interface. Applies only if creating a network interface when launching an instance.',
                                  ),
                                ),
                              ]),
                              AssociateCarrierIpAddress: v.intersect([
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
                                    '<p>Indicates whether to assign a carrier IP address to the network interface.</p> <p>You can only assign a carrier IP address to a network interface that is in a subnet in a Wavelength Zone. For more information about carrier IP addresses, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip">Carrier IP address</a> in the <i>Amazon Web Services Wavelength Developer Guide</i>.</p>',
                                  ),
                                ),
                              ]),
                              InterfaceType: v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    '<p>The type of network interface.</p> <p>Valid values: <code>interface</code> | <code>efa</code> </p>',
                                  ),
                                ),
                              ]),
                              NetworkCardIndex: v.intersect([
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
                                    '<p>The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to network card index 0. The default is network card index 0.</p> <p>If you are using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a> to create Spot Instances, omit this parameter because you can’t specify the network card index when using this API. To specify the network card index, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>',
                                  ),
                                ),
                              ]),
                              Ipv4Prefixes: v.intersect([
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.intersect([Ipv4PrefixSpecificationRequestSchema, v.any()]),
                                  ),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The IPv4 delegated prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv4PrefixCount</code> option.',
                                  ),
                                ),
                              ]),
                              Ipv4PrefixCount: v.intersect([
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
                                    'The number of IPv4 delegated prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv4Prefix</code> option.',
                                  ),
                                ),
                              ]),
                              Ipv6Prefixes: v.intersect([
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.intersect([Ipv6PrefixSpecificationRequestSchema, v.any()]),
                                  ),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The IPv6 delegated prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv6PrefixCount</code> option.',
                                  ),
                                ),
                              ]),
                              Ipv6PrefixCount: v.intersect([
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
                                    'The number of IPv6 delegated prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv6Prefix</code> option.',
                                  ),
                                ),
                              ]),
                            }),
                          ),
                          v.description('Describes a network interface.'),
                        ),
                        v.any(),
                      ]),
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'One or more network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network interface.',
                    ),
                  ),
                ]),
                Placement: v.intersect([
                  SpotPlacementSchema,
                  v.pipe(v.any(), v.description('The placement information for the instance.')),
                ]),
                RamdiskId: v.intersect([
                  RamdiskIdSchema,
                  v.pipe(v.any(), v.description('The ID of the RAM disk.')),
                ]),
                SubnetId: v.intersect([
                  SubnetIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the subnet in which to launch the instance.'),
                  ),
                ]),
                UserData: v.intersect([
                  SensitiveUserDataSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the launch specification for an instance.'),
          ),
        ),
        SpotPrice: v.optional(v.string()),
        Type: v.optional(v.picklist(['one-time', 'persistent'])),
        ValidFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ValidUntil: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        InstanceInterruptionBehavior: v.optional(v.picklist(['hibernate', 'stop', 'terminate'])),
        Action: v.literal('RequestSpotInstances'),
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
    '/#Action=RequestSpotInstances',
    describeRoute({
      operationId: 'POST_RequestSpotInstances',
      description:
        '<p>Creates a Spot Instance request.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html">Spot Instance requests</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <important> <p>We strongly discourage using the RequestSpotInstances API because it is a legacy API with no planned investment. For options for requesting Spot Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-best-practices.html#which-spot-request-method-to-use">Which is the best Spot request method to use?</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </important> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RequestSpotInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('RequestSpotInstances'), Version: v.literal('2016-11-15') }),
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
