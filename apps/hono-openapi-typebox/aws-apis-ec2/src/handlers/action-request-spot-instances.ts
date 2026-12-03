import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSpecificationSchema,
  StringSchema,
  SubnetIdSchema,
  KernelIdSchema,
  ImageIdSchema,
  InstanceTypeSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  SecurityGroupIdStringListSchema,
  NetworkInterfaceIdSchema,
  SnapshotIdSchema,
  RequestSpotInstancesResultSchema,
  RequestSpotLaunchSpecificationSecurityGroupIdListSchema,
  RequestSpotLaunchSpecificationSecurityGroupListSchema,
  IamInstanceProfileSpecificationSchema,
  SpotPlacementSchema,
  SensitiveUserDataSchema,
  InstanceIpv6AddressListSchema,
  Ipv4PrefixListSchema,
  Ipv6PrefixListSchema,
  VolumeTypeSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RequestSpotInstancesResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AvailabilityZoneGroup: Type.Optional(Type.String()),
          BlockDurationMinutes: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ClientToken: Type.Optional(Type.String()),
          DryRun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          InstanceCount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          LaunchGroup: Type.Optional(Type.String()),
          LaunchSpecification: Type.Optional(
            Type.Object(
              {
                SecurityGroupIds: Type.Optional(
                  Type.Intersect([
                    RequestSpotLaunchSpecificationSecurityGroupIdListSchema,
                    Type.Any({ description: 'One or more security group IDs.' }),
                  ]),
                ),
                SecurityGroups: Type.Optional(
                  Type.Intersect([
                    RequestSpotLaunchSpecificationSecurityGroupListSchema,
                    Type.Any({
                      description:
                        'One or more security groups. When requesting instances in a VPC, you must specify the IDs of the security groups. When requesting instances in EC2-Classic, you can specify the names or the IDs of the security groups.',
                    }),
                  ]),
                ),
                AddressingType: Type.Optional(
                  Type.Intersect([StringSchema, Type.Any({ description: 'Deprecated.' })]),
                ),
                BlockDeviceMappings: Type.Optional(
                  Type.Intersect([
                    Type.Array(
                      Type.Intersect([
                        Type.Object(
                          {
                            DeviceName: Type.Optional(
                              Type.Intersect([
                                StringSchema,
                                Type.Any({
                                  description:
                                    'The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).',
                                }),
                              ]),
                            ),
                            VirtualName: Type.Optional(
                              Type.Intersect([
                                StringSchema,
                                Type.Any({
                                  description:
                                    '<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>NVMe instance store volumes are automatically enumerated and assigned a device name. Including them in your block device mapping has no effect.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>',
                                }),
                              ]),
                            ),
                            Ebs: Type.Optional(
                              Type.Intersect([
                                Type.Object(
                                  {
                                    DeleteOnTermination: Type.Optional(
                                      Type.Intersect([
                                        Codec(
                                          Type.String({
                                            pattern:
                                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                          }),
                                        )
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
                                          .Encode((value) => (value ? 'true' : 'false')),
                                        Type.Any({
                                          description:
                                            'Indicates whether the EBS volume is deleted on instance termination. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html#preserving-volumes-on-termination">Preserving Amazon EBS volumes on instance termination</a> in the <i>Amazon EC2 User Guide</i>.',
                                        }),
                                      ]),
                                    ),
                                    Iops: Type.Optional(
                                      Type.Intersect([
                                        Codec(
                                          Type.Refine(
                                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                            (value) => Number.isSafeInteger(Number(value)),
                                            () => 'must be a safe integer',
                                          ),
                                        )
                                          .Decode((value) => Number(value))
                                          .Encode((value) => String(value)),
                                        Type.Any({
                                          description:
                                            '<p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.</p> <p>The following are the supported values for each volume type:</p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> <li> <p> <code>io2</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> and <code>io2</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS.</p> <p>This parameter is required for <code>io1</code> and <code>io2</code> volumes. The default for <code>gp3</code> volumes is 3,000 IOPS. This parameter is not supported for <code>gp2</code>, <code>st1</code>, <code>sc1</code>, or <code>standard</code> volumes.</p>',
                                        }),
                                      ]),
                                    ),
                                    SnapshotId: Type.Optional(
                                      Type.Intersect([
                                        SnapshotIdSchema,
                                        Type.Any({ description: 'The ID of the snapshot.' }),
                                      ]),
                                    ),
                                    VolumeSize: Type.Optional(
                                      Type.Intersect([
                                        Codec(
                                          Type.Refine(
                                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                            (value) => Number.isSafeInteger(Number(value)),
                                            () => 'must be a safe integer',
                                          ),
                                        )
                                          .Decode((value) => Number(value))
                                          .Encode((value) => String(value)),
                                        Type.Any({
                                          description:
                                            '<p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. If you specify a snapshot, the default is the snapshot size. You can specify a volume size that is equal to or larger than the snapshot size.</p> <p>The following are the supported volumes sizes for each volume type:</p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>:1-16,384</p> </li> <li> <p> <code>io1</code> and <code>io2</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul>',
                                        }),
                                      ]),
                                    ),
                                    VolumeType: Type.Optional(
                                      Type.Intersect([
                                        VolumeTypeSchema,
                                        Type.Any({
                                          description:
                                            'The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide</i>. If the volume type is <code>io1</code> or <code>io2</code>, you must specify the IOPS that the volume supports.',
                                        }),
                                      ]),
                                    ),
                                    KmsKeyId: Type.Optional(
                                      Type.Intersect([
                                        StringSchema,
                                        Type.Any({
                                          description:
                                            '<p>Identifier (key ID, key alias, ID ARN, or alias ARN) for a customer managed CMK under which the EBS volume is encrypted.</p> <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet.html">RequestSpotFleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a>.</p>',
                                        }),
                                      ]),
                                    ),
                                    Throughput: Type.Optional(
                                      Type.Intersect([
                                        Codec(
                                          Type.Refine(
                                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                            (value) => Number.isSafeInteger(Number(value)),
                                            () => 'must be a safe integer',
                                          ),
                                        )
                                          .Decode((value) => Number(value))
                                          .Encode((value) => String(value)),
                                        Type.Any({
                                          description:
                                            '<p>The throughput that the volume supports, in MiB/s.</p> <p>This parameter is valid only for <code>gp3</code> volumes.</p> <p>Valid Range: Minimum value of 125. Maximum value of 1000.</p>',
                                        }),
                                      ]),
                                    ),
                                    OutpostArn: Type.Optional(
                                      Type.Intersect([
                                        StringSchema,
                                        Type.Any({
                                          description:
                                            '<p>The ARN of the Outpost on which the snapshot is stored.</p> <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html"> CreateImage</a>.</p>',
                                        }),
                                      ]),
                                    ),
                                    Encrypted: Type.Optional(
                                      Type.Intersect([
                                        Codec(
                                          Type.String({
                                            pattern:
                                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                          }),
                                        )
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
                                          .Encode((value) => (value ? 'true' : 'false')),
                                        Type.Any({
                                          description:
                                            '<p>Indicates whether the encryption state of an EBS volume is changed while being restored from a backing snapshot. The effect of setting the encryption state to <code>true</code> depends on the volume origin (new or from a snapshot), starting encryption state, ownership, and whether encryption by default is enabled. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-parameters">Amazon EBS encryption</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>In no case can you remove encryption from an encrypted volume.</p> <p>Encrypted volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>.</p> <p>This parameter is not returned by <a>DescribeImageAttribute</a>.</p> <p>For <a>CreateImage</a> and <a>RegisterImage</a>, whether you can include this parameter, and the allowed values differ depending on the type of block device mapping you are creating.</p> <ul> <li> <p>If you are creating a block device mapping for a <b>new (empty) volume</b>, you can include this parameter, and specify either <code>true</code> for an encrypted volume, or <code>false</code> for an unencrypted volume. If you omit this parameter, it defaults to <code>false</code> (unencrypted).</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted or unencrypted snapshot</b>, you must omit this parameter. If you include this parameter, the request will fail, regardless of the value that you specify.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing unencrypted volume</b>, you can include this parameter, but you must specify <code>false</code>. If you specify <code>true</code>, the request will fail. In this case, we recommend that you omit the parameter.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted volume</b>, you can include this parameter, and specify either <code>true</code> or <code>false</code>. However, if you specify <code>false</code>, the parameter is ignored and the block device mapping is always encrypted. In this case, we recommend that you omit the parameter.</p> </li> </ul>',
                                        }),
                                      ]),
                                    ),
                                  },
                                  { description: 'Describes a block device for an EBS volume.' },
                                ),
                                Type.Any({
                                  description:
                                    'Parameters used to automatically set up EBS volumes when the instance is launched.',
                                }),
                              ]),
                            ),
                            NoDevice: Type.Optional(
                              Type.Intersect([
                                StringSchema,
                                Type.Any({
                                  description:
                                    'To omit the device from the block device mapping, specify an empty string. When this property is specified, the device is removed from the block device mapping regardless of the assigned value.',
                                }),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Describes a block device mapping, which defines the EBS volumes and instance store volumes to attach to an instance at launch.',
                          },
                        ),
                        Type.Any(),
                      ]),
                    ),
                    Type.Any({
                      description:
                        "One or more block device mapping entries. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume encryption status.",
                    }),
                  ]),
                ),
                EbsOptimized: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        "<p>Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p> <p>Default: <code>false</code> </p>",
                    }),
                  ]),
                ),
                IamInstanceProfile: Type.Optional(
                  Type.Intersect([
                    IamInstanceProfileSpecificationSchema,
                    Type.Any({ description: 'The IAM instance profile.' }),
                  ]),
                ),
                ImageId: Type.Optional(
                  Type.Intersect([ImageIdSchema, Type.Any({ description: 'The ID of the AMI.' })]),
                ),
                InstanceType: Type.Optional(
                  Type.Intersect([
                    InstanceTypeSchema,
                    Type.Any({
                      description: 'The instance type. Only one instance type can be specified.',
                    }),
                  ]),
                ),
                KernelId: Type.Optional(
                  Type.Intersect([
                    KernelIdSchema,
                    Type.Any({ description: 'The ID of the kernel.' }),
                  ]),
                ),
                KeyName: Type.Optional(
                  Type.Intersect([
                    KeyPairNameSchema,
                    Type.Any({ description: 'The name of the key pair.' }),
                  ]),
                ),
                Monitoring: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        Enabled: Type.Intersect([
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          Type.Any({
                            description:
                              'Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
                          }),
                        ]),
                      },
                      { description: 'Describes the monitoring of an instance.' },
                    ),
                    Type.Any({
                      description:
                        '<p>Indicates whether basic or detailed monitoring is enabled for the instance.</p> <p>Default: Disabled</p>',
                    }),
                  ]),
                ),
                NetworkInterfaces: Type.Optional(
                  Type.Intersect([
                    Type.Array(
                      Type.Intersect([
                        Type.Object(
                          {
                            AssociatePublicIpAddress: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                Type.Any({
                                  description:
                                    'Indicates whether to assign a public IPv4 address to an instance you launch in a VPC. The public IP address can only be assigned to a network interface for eth0, and can only be assigned to a new network interface, not an existing one. You cannot specify more than one network interface in the request. If launching into a default subnet, the default value is <code>true</code>.',
                                }),
                              ]),
                            ),
                            DeleteOnTermination: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                Type.Any({
                                  description:
                                    'If set to <code>true</code>, the interface is deleted when the instance is terminated. You can specify <code>true</code> only if creating a new network interface when launching an instance.',
                                }),
                              ]),
                            ),
                            Description: Type.Optional(
                              Type.Intersect([
                                StringSchema,
                                Type.Any({
                                  description:
                                    'The description of the network interface. Applies only if creating a network interface when launching an instance.',
                                }),
                              ]),
                            ),
                            DeviceIndex: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                Type.Any({
                                  description:
                                    '<p>The position of the network interface in the attachment order. A primary network interface has a device index of 0.</p> <p>If you specify a network interface when launching an instance, you must specify the device index.</p>',
                                }),
                              ]),
                            ),
                            Groups: Type.Optional(
                              Type.Intersect([
                                SecurityGroupIdStringListSchema,
                                Type.Any({
                                  description:
                                    'The IDs of the security groups for the network interface. Applies only if creating a network interface when launching an instance.',
                                }),
                              ]),
                            ),
                            Ipv6AddressCount: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                Type.Any({
                                  description:
                                    "A number of IPv6 addresses to assign to the network interface. Amazon EC2 chooses the IPv6 addresses from the range of the subnet. You cannot specify this option and the option to assign specific IPv6 addresses in the same request. You can specify this option if you've specified a minimum number of instances to launch.",
                                }),
                              ]),
                            ),
                            Ipv6Addresses: Type.Optional(
                              Type.Intersect([
                                InstanceIpv6AddressListSchema,
                                Type.Any({
                                  description:
                                    "The IPv6 addresses to assign to the network interface. You cannot specify this option and the option to assign a number of IPv6 addresses in the same request. You cannot specify this option if you've specified a minimum number of instances to launch.",
                                }),
                              ]),
                            ),
                            NetworkInterfaceId: Type.Optional(
                              Type.Intersect([
                                NetworkInterfaceIdSchema,
                                Type.Any({
                                  description:
                                    '<p>The ID of the network interface.</p> <p>If you are creating a Spot Fleet, omit this parameter because you can’t specify a network interface ID in a launch specification.</p>',
                                }),
                              ]),
                            ),
                            PrivateIpAddress: Type.Optional(
                              Type.Intersect([
                                StringSchema,
                                Type.Any({
                                  description:
                                    'The private IPv4 address of the network interface. Applies only if creating a network interface when launching an instance. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                }),
                              ]),
                            ),
                            PrivateIpAddresses: Type.Optional(
                              Type.Intersect([
                                Type.Array(
                                  Type.Intersect([
                                    Type.Object(
                                      {
                                        Primary: Type.Optional(
                                          Type.Intersect([
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                            Type.Any({
                                              description:
                                                'Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4 address can be designated as primary.',
                                            }),
                                          ]),
                                        ),
                                        PrivateIpAddress: Type.Optional(
                                          Type.Intersect([
                                            StringSchema,
                                            Type.Any({ description: 'The private IPv4 address.' }),
                                          ]),
                                        ),
                                      },
                                      {
                                        description:
                                          'Describes a secondary private IPv4 address for a network interface.',
                                      },
                                    ),
                                    Type.Any(),
                                  ]),
                                ),
                                Type.Any({
                                  description:
                                    'The private IPv4 addresses to assign to the network interface. Only one private IPv4 address can be designated as primary. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                }),
                              ]),
                            ),
                            SecondaryPrivateIpAddressCount: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                Type.Any({
                                  description:
                                    'The number of secondary private IPv4 addresses. You can\'t specify this option and specify more than one private IP address using the private IP addresses option. You cannot specify this option if you\'re launching more than one instance in a <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a> request.',
                                }),
                              ]),
                            ),
                            SubnetId: Type.Optional(
                              Type.Intersect([
                                StringSchema,
                                Type.Any({
                                  description:
                                    'The ID of the subnet associated with the network interface. Applies only if creating a network interface when launching an instance.',
                                }),
                              ]),
                            ),
                            AssociateCarrierIpAddress: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                Type.Any({
                                  description:
                                    '<p>Indicates whether to assign a carrier IP address to the network interface.</p> <p>You can only assign a carrier IP address to a network interface that is in a subnet in a Wavelength Zone. For more information about carrier IP addresses, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip">Carrier IP address</a> in the <i>Amazon Web Services Wavelength Developer Guide</i>.</p>',
                                }),
                              ]),
                            ),
                            InterfaceType: Type.Optional(
                              Type.Intersect([
                                StringSchema,
                                Type.Any({
                                  description:
                                    '<p>The type of network interface.</p> <p>Valid values: <code>interface</code> | <code>efa</code> </p>',
                                }),
                              ]),
                            ),
                            NetworkCardIndex: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                Type.Any({
                                  description:
                                    '<p>The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to network card index 0. The default is network card index 0.</p> <p>If you are using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">RequestSpotInstances</a> to create Spot Instances, omit this parameter because you can’t specify the network card index when using this API. To specify the network card index, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html">RunInstances</a>.</p>',
                                }),
                              ]),
                            ),
                            Ipv4Prefixes: Type.Optional(
                              Type.Intersect([
                                Ipv4PrefixListSchema,
                                Type.Any({
                                  description:
                                    'The IPv4 delegated prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv4PrefixCount</code> option.',
                                }),
                              ]),
                            ),
                            Ipv4PrefixCount: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                Type.Any({
                                  description:
                                    'The number of IPv4 delegated prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv4Prefix</code> option.',
                                }),
                              ]),
                            ),
                            Ipv6Prefixes: Type.Optional(
                              Type.Intersect([
                                Ipv6PrefixListSchema,
                                Type.Any({
                                  description:
                                    'The IPv6 delegated prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv6PrefixCount</code> option.',
                                }),
                              ]),
                            ),
                            Ipv6PrefixCount: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                Type.Any({
                                  description:
                                    'The number of IPv6 delegated prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv6Prefix</code> option.',
                                }),
                              ]),
                            ),
                          },
                          { description: 'Describes a network interface.' },
                        ),
                        Type.Any(),
                      ]),
                    ),
                    Type.Any({
                      description:
                        'One or more network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network interface.',
                    }),
                  ]),
                ),
                Placement: Type.Optional(
                  Type.Intersect([
                    SpotPlacementSchema,
                    Type.Any({ description: 'The placement information for the instance.' }),
                  ]),
                ),
                RamdiskId: Type.Optional(
                  Type.Intersect([
                    RamdiskIdSchema,
                    Type.Any({ description: 'The ID of the RAM disk.' }),
                  ]),
                ),
                SubnetId: Type.Optional(
                  Type.Intersect([
                    SubnetIdSchema,
                    Type.Any({
                      description: 'The ID of the subnet in which to launch the instance.',
                    }),
                  ]),
                ),
                UserData: Type.Optional(
                  Type.Intersect([
                    SensitiveUserDataSchema,
                    Type.Any({
                      description:
                        'The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.',
                    }),
                  ]),
                ),
              },
              { description: 'Describes the launch specification for an instance.' },
            ),
          ),
          SpotPrice: Type.Optional(Type.String()),
          Type: Type.Optional(Type.Union([Type.Literal('one-time'), Type.Literal('persistent')])),
          ValidFrom: Type.Optional(Type.String({ format: 'date-time' })),
          ValidUntil: Type.Optional(Type.String({ format: 'date-time' })),
          TagSpecification: Type.Optional(
            Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
          ),
          InstanceInterruptionBehavior: Type.Optional(
            Type.Union([
              Type.Literal('hibernate'),
              Type.Literal('stop'),
              Type.Literal('terminate'),
            ]),
          ),
          Action: Type.Literal('RequestSpotInstances'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RequestSpotInstancesResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RequestSpotInstances'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
