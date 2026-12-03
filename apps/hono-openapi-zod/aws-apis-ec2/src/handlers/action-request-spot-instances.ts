import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        AvailabilityZoneGroup: z.string().exactOptional(),
        BlockDurationMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        InstanceCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        LaunchGroup: z.string().exactOptional(),
        LaunchSpecification: z
          .object({
            SecurityGroupIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(SecurityGroupIdSchema, z.any())),
                ),
                z.any().meta({ description: 'One or more security group IDs.' }),
              )
              .exactOptional(),
            SecurityGroups: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(StringSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'One or more security groups. When requesting instances in a VPC, you must specify the IDs of the security groups. When requesting instances in EC2-Classic, you can specify the names or the IDs of the security groups.',
                  }),
              )
              .exactOptional(),
            AddressingType: z
              .intersection(StringSchema, z.any().meta({ description: 'Deprecated.' }))
              .exactOptional(),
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
                          VirtualName: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>NVMe instance store volumes are automatically enumerated and assigned a device name. Including them in your block device mapping has no effect.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>',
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
                                            'Indicates whether the EBS volume is deleted on instance termination. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html#preserving-volumes-on-termination">Preserving Amazon EBS volumes on instance termination</a> in the <i>Amazon EC2 User Guide</i>.',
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
                                            '<p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.</p> <p>The following are the supported values for each volume type:</p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> <li> <p> <code>io2</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> and <code>io2</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS.</p> <p>This parameter is required for <code>io1</code> and <code>io2</code> volumes. The default for <code>gp3</code> volumes is 3,000 IOPS. This parameter is not supported for <code>gp2</code>, <code>st1</code>, <code>sc1</code>, or <code>standard</code> volumes.</p>',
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
                                            '<p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. If you specify a snapshot, the default is the snapshot size. You can specify a volume size that is equal to or larger than the snapshot size.</p> <p>The following are the supported volumes sizes for each volume type:</p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>:1-16,384</p> </li> <li> <p> <code>io1</code> and <code>io2</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul>',
                                        }),
                                    )
                                    .exactOptional(),
                                  VolumeType: z
                                    .intersection(
                                      VolumeTypeSchema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide</i>. If the volume type is <code>io1</code> or <code>io2</code>, you must specify the IOPS that the volume supports.',
                                        }),
                                    )
                                    .exactOptional(),
                                  KmsKeyId: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>Identifier (key ID, key alias, ID ARN, or alias ARN) for a customer managed CMK under which the EBS volume is encrypted.</p> <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet.html">RequestSpotFleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a>.</p>',
                                        }),
                                    )
                                    .exactOptional(),
                                  Throughput: z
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
                                            '<p>The throughput that the volume supports, in MiB/s.</p> <p>This parameter is valid only for <code>gp3</code> volumes.</p> <p>Valid Range: Minimum value of 125. Maximum value of 1000.</p>',
                                        }),
                                    )
                                    .exactOptional(),
                                  OutpostArn: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>The ARN of the Outpost on which the snapshot is stored.</p> <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html"> CreateImage</a>.</p>',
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
                                            '<p>Indicates whether the encryption state of an EBS volume is changed while being restored from a backing snapshot. The effect of setting the encryption state to <code>true</code> depends on the volume origin (new or from a snapshot), starting encryption state, ownership, and whether encryption by default is enabled. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-parameters">Amazon EBS encryption</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>In no case can you remove encryption from an encrypted volume.</p> <p>Encrypted volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>.</p> <p>This parameter is not returned by <a>DescribeImageAttribute</a>.</p> <p>For <a>CreateImage</a> and <a>RegisterImage</a>, whether you can include this parameter, and the allowed values differ depending on the type of block device mapping you are creating.</p> <ul> <li> <p>If you are creating a block device mapping for a <b>new (empty) volume</b>, you can include this parameter, and specify either <code>true</code> for an encrypted volume, or <code>false</code> for an unencrypted volume. If you omit this parameter, it defaults to <code>false</code> (unencrypted).</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted or unencrypted snapshot</b>, you must omit this parameter. If you include this parameter, the request will fail, regardless of the value that you specify.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing unencrypted volume</b>, you can include this parameter, but you must specify <code>false</code>. If you specify <code>true</code>, the request will fail. In this case, we recommend that you omit the parameter.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted volume</b>, you can include this parameter, and specify either <code>true</code> or <code>false</code>. However, if you specify <code>false</code>, the parameter is ignored and the block device mapping is always encrypted. In this case, we recommend that you omit the parameter.</p> </li> </ul>',
                                        }),
                                    )
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Describes a block device for an EBS volume.',
                                }),
                              z
                                .any()
                                .meta({
                                  description:
                                    'Parameters used to automatically set up EBS volumes when the instance is launched.',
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
                                    'To omit the device from the block device mapping, specify an empty string. When this property is specified, the device is removed from the block device mapping regardless of the assigned value.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Describes a block device mapping, which defines the EBS volumes and instance store volumes to attach to an instance at launch.',
                        }),
                      z.any(),
                    ),
                  ),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "One or more block device mapping entries. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume encryption status.",
                  }),
              )
              .exactOptional(),
            EbsOptimized: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      "<p>Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p> <p>Default: <code>false</code> </p>",
                  }),
              )
              .exactOptional(),
            IamInstanceProfile: z
              .intersection(
                IamInstanceProfileSpecificationSchema,
                z.any().meta({ description: 'The IAM instance profile.' }),
              )
              .exactOptional(),
            ImageId: z
              .intersection(ImageIdSchema, z.any().meta({ description: 'The ID of the AMI.' }))
              .exactOptional(),
            InstanceType: z
              .intersection(
                InstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The instance type. Only one instance type can be specified.',
                  }),
              )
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
                    Enabled: z.intersection(
                      z.stringbool(),
                      z
                        .any()
                        .meta({
                          description:
                            'Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
                        }),
                    ),
                  })
                  .meta({ description: 'Describes the monitoring of an instance.' }),
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates whether basic or detailed monitoring is enabled for the instance.</p> <p>Default: Disabled</p>',
                  }),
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
                                    'Indicates whether to assign a public IPv4 address to an instance you launch in a VPC. The public IP address can only be assigned to a network interface for eth0, and can only be assigned to a new network interface, not an existing one. You cannot specify more than one network interface in the request. If launching into a default subnet, the default value is <code>true</code>.',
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
                                    'If set to <code>true</code>, the interface is deleted when the instance is terminated. You can specify <code>true</code> only if creating a new network interface when launching an instance.',
                                }),
                            )
                            .exactOptional(),
                          Description: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The description of the network interface. Applies only if creating a network interface when launching an instance.',
                                }),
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
                                    '<p>The position of the network interface in the attachment order. A primary network interface has a device index of 0.</p> <p>If you specify a network interface when launching an instance, you must specify the device index.</p>',
                                }),
                            )
                            .exactOptional(),
                          Groups: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.intersection(SecurityGroupIdSchema, z.any())),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    'The IDs of the security groups for the network interface. Applies only if creating a network interface when launching an instance.',
                                }),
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
                                    "A number of IPv6 addresses to assign to the network interface. Amazon EC2 chooses the IPv6 addresses from the range of the subnet. You cannot specify this option and the option to assign specific IPv6 addresses in the same request. You can specify this option if you've specified a minimum number of instances to launch.",
                                }),
                            )
                            .exactOptional(),
                          Ipv6Addresses: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.intersection(InstanceIpv6AddressSchema, z.any())),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    "The IPv6 addresses to assign to the network interface. You cannot specify this option and the option to assign a number of IPv6 addresses in the same request. You cannot specify this option if you've specified a minimum number of instances to launch.",
                                }),
                            )
                            .exactOptional(),
                          NetworkInterfaceId: z
                            .intersection(
                              NetworkInterfaceIdSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>The ID of the network interface.</p> <p>If you are creating a Spot Fleet, omit this parameter because you can’t specify a network interface ID in a launch specification.</p>',
                                }),
                            )
                            .exactOptional(),
                          PrivateIpAddress: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The private IPv4 address of the network interface. Applies only if creating a network interface when launching an instance. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                }),
                            )
                            .exactOptional(),
                          PrivateIpAddresses: z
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
                                                  'Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4 address can be designated as primary.',
                                              }),
                                          )
                                          .exactOptional(),
                                        PrivateIpAddress: z
                                          .intersection(
                                            StringSchema,
                                            z
                                              .any()
                                              .meta({ description: 'The private IPv4 address.' }),
                                          )
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Describes a secondary private IPv4 address for a network interface.',
                                      }),
                                    z.any(),
                                  ),
                                ),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    'The private IPv4 addresses to assign to the network interface. Only one private IPv4 address can be designated as primary. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                }),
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
                                  description:
                                    'The number of secondary private IPv4 addresses. You can\'t specify this option and specify more than one private IP address using the private IP addresses option. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                }),
                            )
                            .exactOptional(),
                          SubnetId: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The ID of the subnet associated with the network interface. Applies only if creating a network interface when launching an instance.',
                                }),
                            )
                            .exactOptional(),
                          AssociateCarrierIpAddress: z
                            .intersection(
                              z.stringbool(),
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>Indicates whether to assign a carrier IP address to the network interface.</p> <p>You can only assign a carrier IP address to a network interface that is in a subnet in a Wavelength Zone. For more information about carrier IP addresses, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip">Carrier IP address</a> in the <i>Amazon Web Services Wavelength Developer Guide</i>.</p>',
                                }),
                            )
                            .exactOptional(),
                          InterfaceType: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>The type of network interface.</p> <p>Valid values: <code>interface</code> | <code>efa</code> </p>',
                                }),
                            )
                            .exactOptional(),
                          NetworkCardIndex: z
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
                                    '<p>The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to network card index 0. The default is network card index 0.</p> <p>If you are using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a> to create Spot Instances, omit this parameter because you can’t specify the network card index when using this API. To specify the network card index, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>',
                                }),
                            )
                            .exactOptional(),
                          Ipv4Prefixes: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.intersection(Ipv4PrefixSpecificationRequestSchema, z.any()),
                                ),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    'The IPv4 delegated prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv4PrefixCount</code> option.',
                                }),
                            )
                            .exactOptional(),
                          Ipv4PrefixCount: z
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
                                    'The number of IPv4 delegated prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv4Prefix</code> option.',
                                }),
                            )
                            .exactOptional(),
                          Ipv6Prefixes: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.intersection(Ipv6PrefixSpecificationRequestSchema, z.any()),
                                ),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    'The IPv6 delegated prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv6PrefixCount</code> option.',
                                }),
                            )
                            .exactOptional(),
                          Ipv6PrefixCount: z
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
                                    'The number of IPv6 delegated prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv6Prefix</code> option.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: 'Describes a network interface.' }),
                      z.any(),
                    ),
                  ),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'One or more network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network interface.',
                  }),
              )
              .exactOptional(),
            Placement: z
              .intersection(
                SpotPlacementSchema,
                z.any().meta({ description: 'The placement information for the instance.' }),
              )
              .exactOptional(),
            RamdiskId: z
              .intersection(
                RamdiskIdSchema,
                z.any().meta({ description: 'The ID of the RAM disk.' }),
              )
              .exactOptional(),
            SubnetId: z
              .intersection(
                SubnetIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the subnet in which to launch the instance.' }),
              )
              .exactOptional(),
            UserData: z
              .intersection(
                SensitiveUserDataSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the launch specification for an instance.' })
          .exactOptional(),
        SpotPrice: z.string().exactOptional(),
        Type: z.enum(['one-time', 'persistent']).exactOptional(),
        ValidFrom: z.iso.datetime({ offset: true }).exactOptional(),
        ValidUntil: z.iso.datetime({ offset: true }).exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        InstanceInterruptionBehavior: z.enum(['hibernate', 'stop', 'terminate']).exactOptional(),
        Action: z.literal('RequestSpotInstances'),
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
      z.object({ Action: z.literal('RequestSpotInstances'), Version: z.literal('2016-11-15') }),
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
