import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSpecificationSchema,
  StringSchema,
  SecurityGroupIdSchema,
  SecurityGroupIdStringListSchema,
  InstanceIpv6AddressSchema,
  NetworkInterfaceIdSchema,
  LaunchTemplateIdSchema,
  PlacementGroupNameSchema,
  PlacementGroupIdSchema,
  DateTimeSchema,
  SecurityGroupNameSchema,
  SnapshotIdSchema,
  CapacityReservationPreferenceSchema,
  CapacityReservationTargetSchema,
  InstanceInterruptionBehaviorSchema,
  ReservationSchema,
  TenancySchema,
  ElasticGpuSpecificationSchema,
  MarketTypeSchema,
  LicenseConfigurationRequestSchema,
  HttpTokensStateSchema,
  InstanceMetadataEndpointStateSchema,
  InstanceMetadataProtocolStateSchema,
  InstanceMetadataTagsStateSchema,
  HostnameTypeSchema,
  InstanceAutoRecoveryStateSchema,
  InstanceIpv6AddressListSchema,
  Ipv4PrefixListSchema,
  Ipv6PrefixListSchema,
  VolumeTypeSchema,
  SpotInstanceTypeSchema,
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

export const actionRunInstancesHandler = new Hono()
  .get(
    '/#Action=RunInstances',
    describeRoute({
      operationId: 'GET_RunInstances',
      description:
        '<p>Launches the specified number of instances using an AMI for which you have permissions.</p> <p>You can specify a number of options, or leave the default options. The following rules apply:</p> <ul> <li> <p>[EC2-VPC] If you don\'t specify a subnet ID, we choose a default subnet from your default VPC for you. If you don\'t have a default VPC, you must specify a subnet ID in the request.</p> </li> <li> <p>[EC2-Classic] If don\'t specify an Availability Zone, we choose one for you.</p> </li> <li> <p>Some instance types must be launched into a VPC. If you do not have a default VPC, or if you do not specify a subnet ID, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-vpc.html#vpc-only-instance-types">Instance types available only in a VPC</a>.</p> </li> <li> <p>[EC2-VPC] All instances have a network interface with a primary private IPv4 address. If you don\'t specify this address, we choose one from the IPv4 range of your subnet.</p> </li> <li> <p>Not all instance types support IPv6 addresses. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a>.</p> </li> <li> <p>If you don\'t specify a security group ID, we use the default security group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Security groups</a>.</p> </li> <li> <p>If any of the AMIs have a product code attached for which the user has not subscribed, the request fails.</p> </li> </ul> <p>You can create a <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">launch template</a>, which is a resource that contains the parameters to launch an instance. When you launch an instance using <a>RunInstances</a>, you can specify the launch template instead of specifying the launch parameters.</p> <p>To ensure faster instance launches, break up large requests into smaller batches. For example, create five separate launch requests for 100 instances each instead of one launch request for 500 instances.</p> <p>An instance is ready for you to use when it\'s in the <code>running</code> state. You can check the state of your instance using <a>DescribeInstances</a>. You can tag instances and EBS volumes during launch, after launch, or both. For more information, see <a>CreateTags</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a>.</p> <p>Linux instances have access to the public key of the key pair at boot. You can use this key to provide secure access to the instance. Amazon EC2 public images use this feature to provide secure access without passwords. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Key pairs</a>.</p> <p>For troubleshooting, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_InstanceStraightToTerminated.html">What to do if an instance immediately terminates</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html">Troubleshooting connecting to your instance</a>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(ReservationSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          BlockDeviceMapping: Type.Optional(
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
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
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
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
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
          ),
          ImageId: Type.Optional(Type.String()),
          InstanceType: Type.Optional(
            Type.Union([
              Type.Literal('a1.medium'),
              Type.Literal('a1.large'),
              Type.Literal('a1.xlarge'),
              Type.Literal('a1.2xlarge'),
              Type.Literal('a1.4xlarge'),
              Type.Literal('a1.metal'),
              Type.Literal('c1.medium'),
              Type.Literal('c1.xlarge'),
              Type.Literal('c3.large'),
              Type.Literal('c3.xlarge'),
              Type.Literal('c3.2xlarge'),
              Type.Literal('c3.4xlarge'),
              Type.Literal('c3.8xlarge'),
              Type.Literal('c4.large'),
              Type.Literal('c4.xlarge'),
              Type.Literal('c4.2xlarge'),
              Type.Literal('c4.4xlarge'),
              Type.Literal('c4.8xlarge'),
              Type.Literal('c5.large'),
              Type.Literal('c5.xlarge'),
              Type.Literal('c5.2xlarge'),
              Type.Literal('c5.4xlarge'),
              Type.Literal('c5.9xlarge'),
              Type.Literal('c5.12xlarge'),
              Type.Literal('c5.18xlarge'),
              Type.Literal('c5.24xlarge'),
              Type.Literal('c5.metal'),
              Type.Literal('c5a.large'),
              Type.Literal('c5a.xlarge'),
              Type.Literal('c5a.2xlarge'),
              Type.Literal('c5a.4xlarge'),
              Type.Literal('c5a.8xlarge'),
              Type.Literal('c5a.12xlarge'),
              Type.Literal('c5a.16xlarge'),
              Type.Literal('c5a.24xlarge'),
              Type.Literal('c5ad.large'),
              Type.Literal('c5ad.xlarge'),
              Type.Literal('c5ad.2xlarge'),
              Type.Literal('c5ad.4xlarge'),
              Type.Literal('c5ad.8xlarge'),
              Type.Literal('c5ad.12xlarge'),
              Type.Literal('c5ad.16xlarge'),
              Type.Literal('c5ad.24xlarge'),
              Type.Literal('c5d.large'),
              Type.Literal('c5d.xlarge'),
              Type.Literal('c5d.2xlarge'),
              Type.Literal('c5d.4xlarge'),
              Type.Literal('c5d.9xlarge'),
              Type.Literal('c5d.12xlarge'),
              Type.Literal('c5d.18xlarge'),
              Type.Literal('c5d.24xlarge'),
              Type.Literal('c5d.metal'),
              Type.Literal('c5n.large'),
              Type.Literal('c5n.xlarge'),
              Type.Literal('c5n.2xlarge'),
              Type.Literal('c5n.4xlarge'),
              Type.Literal('c5n.9xlarge'),
              Type.Literal('c5n.18xlarge'),
              Type.Literal('c5n.metal'),
              Type.Literal('c6g.medium'),
              Type.Literal('c6g.large'),
              Type.Literal('c6g.xlarge'),
              Type.Literal('c6g.2xlarge'),
              Type.Literal('c6g.4xlarge'),
              Type.Literal('c6g.8xlarge'),
              Type.Literal('c6g.12xlarge'),
              Type.Literal('c6g.16xlarge'),
              Type.Literal('c6g.metal'),
              Type.Literal('c6gd.medium'),
              Type.Literal('c6gd.large'),
              Type.Literal('c6gd.xlarge'),
              Type.Literal('c6gd.2xlarge'),
              Type.Literal('c6gd.4xlarge'),
              Type.Literal('c6gd.8xlarge'),
              Type.Literal('c6gd.12xlarge'),
              Type.Literal('c6gd.16xlarge'),
              Type.Literal('c6gd.metal'),
              Type.Literal('c6gn.medium'),
              Type.Literal('c6gn.large'),
              Type.Literal('c6gn.xlarge'),
              Type.Literal('c6gn.2xlarge'),
              Type.Literal('c6gn.4xlarge'),
              Type.Literal('c6gn.8xlarge'),
              Type.Literal('c6gn.12xlarge'),
              Type.Literal('c6gn.16xlarge'),
              Type.Literal('c6i.large'),
              Type.Literal('c6i.xlarge'),
              Type.Literal('c6i.2xlarge'),
              Type.Literal('c6i.4xlarge'),
              Type.Literal('c6i.8xlarge'),
              Type.Literal('c6i.12xlarge'),
              Type.Literal('c6i.16xlarge'),
              Type.Literal('c6i.24xlarge'),
              Type.Literal('c6i.32xlarge'),
              Type.Literal('c6i.metal'),
              Type.Literal('cc1.4xlarge'),
              Type.Literal('cc2.8xlarge'),
              Type.Literal('cg1.4xlarge'),
              Type.Literal('cr1.8xlarge'),
              Type.Literal('d2.xlarge'),
              Type.Literal('d2.2xlarge'),
              Type.Literal('d2.4xlarge'),
              Type.Literal('d2.8xlarge'),
              Type.Literal('d3.xlarge'),
              Type.Literal('d3.2xlarge'),
              Type.Literal('d3.4xlarge'),
              Type.Literal('d3.8xlarge'),
              Type.Literal('d3en.xlarge'),
              Type.Literal('d3en.2xlarge'),
              Type.Literal('d3en.4xlarge'),
              Type.Literal('d3en.6xlarge'),
              Type.Literal('d3en.8xlarge'),
              Type.Literal('d3en.12xlarge'),
              Type.Literal('dl1.24xlarge'),
              Type.Literal('f1.2xlarge'),
              Type.Literal('f1.4xlarge'),
              Type.Literal('f1.16xlarge'),
              Type.Literal('g2.2xlarge'),
              Type.Literal('g2.8xlarge'),
              Type.Literal('g3.4xlarge'),
              Type.Literal('g3.8xlarge'),
              Type.Literal('g3.16xlarge'),
              Type.Literal('g3s.xlarge'),
              Type.Literal('g4ad.xlarge'),
              Type.Literal('g4ad.2xlarge'),
              Type.Literal('g4ad.4xlarge'),
              Type.Literal('g4ad.8xlarge'),
              Type.Literal('g4ad.16xlarge'),
              Type.Literal('g4dn.xlarge'),
              Type.Literal('g4dn.2xlarge'),
              Type.Literal('g4dn.4xlarge'),
              Type.Literal('g4dn.8xlarge'),
              Type.Literal('g4dn.12xlarge'),
              Type.Literal('g4dn.16xlarge'),
              Type.Literal('g4dn.metal'),
              Type.Literal('g5.xlarge'),
              Type.Literal('g5.2xlarge'),
              Type.Literal('g5.4xlarge'),
              Type.Literal('g5.8xlarge'),
              Type.Literal('g5.12xlarge'),
              Type.Literal('g5.16xlarge'),
              Type.Literal('g5.24xlarge'),
              Type.Literal('g5.48xlarge'),
              Type.Literal('g5g.xlarge'),
              Type.Literal('g5g.2xlarge'),
              Type.Literal('g5g.4xlarge'),
              Type.Literal('g5g.8xlarge'),
              Type.Literal('g5g.16xlarge'),
              Type.Literal('g5g.metal'),
              Type.Literal('hi1.4xlarge'),
              Type.Literal('hpc6a.48xlarge'),
              Type.Literal('hs1.8xlarge'),
              Type.Literal('h1.2xlarge'),
              Type.Literal('h1.4xlarge'),
              Type.Literal('h1.8xlarge'),
              Type.Literal('h1.16xlarge'),
              Type.Literal('i2.xlarge'),
              Type.Literal('i2.2xlarge'),
              Type.Literal('i2.4xlarge'),
              Type.Literal('i2.8xlarge'),
              Type.Literal('i3.large'),
              Type.Literal('i3.xlarge'),
              Type.Literal('i3.2xlarge'),
              Type.Literal('i3.4xlarge'),
              Type.Literal('i3.8xlarge'),
              Type.Literal('i3.16xlarge'),
              Type.Literal('i3.metal'),
              Type.Literal('i3en.large'),
              Type.Literal('i3en.xlarge'),
              Type.Literal('i3en.2xlarge'),
              Type.Literal('i3en.3xlarge'),
              Type.Literal('i3en.6xlarge'),
              Type.Literal('i3en.12xlarge'),
              Type.Literal('i3en.24xlarge'),
              Type.Literal('i3en.metal'),
              Type.Literal('im4gn.large'),
              Type.Literal('im4gn.xlarge'),
              Type.Literal('im4gn.2xlarge'),
              Type.Literal('im4gn.4xlarge'),
              Type.Literal('im4gn.8xlarge'),
              Type.Literal('im4gn.16xlarge'),
              Type.Literal('inf1.xlarge'),
              Type.Literal('inf1.2xlarge'),
              Type.Literal('inf1.6xlarge'),
              Type.Literal('inf1.24xlarge'),
              Type.Literal('is4gen.medium'),
              Type.Literal('is4gen.large'),
              Type.Literal('is4gen.xlarge'),
              Type.Literal('is4gen.2xlarge'),
              Type.Literal('is4gen.4xlarge'),
              Type.Literal('is4gen.8xlarge'),
              Type.Literal('m1.small'),
              Type.Literal('m1.medium'),
              Type.Literal('m1.large'),
              Type.Literal('m1.xlarge'),
              Type.Literal('m2.xlarge'),
              Type.Literal('m2.2xlarge'),
              Type.Literal('m2.4xlarge'),
              Type.Literal('m3.medium'),
              Type.Literal('m3.large'),
              Type.Literal('m3.xlarge'),
              Type.Literal('m3.2xlarge'),
              Type.Literal('m4.large'),
              Type.Literal('m4.xlarge'),
              Type.Literal('m4.2xlarge'),
              Type.Literal('m4.4xlarge'),
              Type.Literal('m4.10xlarge'),
              Type.Literal('m4.16xlarge'),
              Type.Literal('m5.large'),
              Type.Literal('m5.xlarge'),
              Type.Literal('m5.2xlarge'),
              Type.Literal('m5.4xlarge'),
              Type.Literal('m5.8xlarge'),
              Type.Literal('m5.12xlarge'),
              Type.Literal('m5.16xlarge'),
              Type.Literal('m5.24xlarge'),
              Type.Literal('m5.metal'),
              Type.Literal('m5a.large'),
              Type.Literal('m5a.xlarge'),
              Type.Literal('m5a.2xlarge'),
              Type.Literal('m5a.4xlarge'),
              Type.Literal('m5a.8xlarge'),
              Type.Literal('m5a.12xlarge'),
              Type.Literal('m5a.16xlarge'),
              Type.Literal('m5a.24xlarge'),
              Type.Literal('m5ad.large'),
              Type.Literal('m5ad.xlarge'),
              Type.Literal('m5ad.2xlarge'),
              Type.Literal('m5ad.4xlarge'),
              Type.Literal('m5ad.8xlarge'),
              Type.Literal('m5ad.12xlarge'),
              Type.Literal('m5ad.16xlarge'),
              Type.Literal('m5ad.24xlarge'),
              Type.Literal('m5d.large'),
              Type.Literal('m5d.xlarge'),
              Type.Literal('m5d.2xlarge'),
              Type.Literal('m5d.4xlarge'),
              Type.Literal('m5d.8xlarge'),
              Type.Literal('m5d.12xlarge'),
              Type.Literal('m5d.16xlarge'),
              Type.Literal('m5d.24xlarge'),
              Type.Literal('m5d.metal'),
              Type.Literal('m5dn.large'),
              Type.Literal('m5dn.xlarge'),
              Type.Literal('m5dn.2xlarge'),
              Type.Literal('m5dn.4xlarge'),
              Type.Literal('m5dn.8xlarge'),
              Type.Literal('m5dn.12xlarge'),
              Type.Literal('m5dn.16xlarge'),
              Type.Literal('m5dn.24xlarge'),
              Type.Literal('m5dn.metal'),
              Type.Literal('m5n.large'),
              Type.Literal('m5n.xlarge'),
              Type.Literal('m5n.2xlarge'),
              Type.Literal('m5n.4xlarge'),
              Type.Literal('m5n.8xlarge'),
              Type.Literal('m5n.12xlarge'),
              Type.Literal('m5n.16xlarge'),
              Type.Literal('m5n.24xlarge'),
              Type.Literal('m5n.metal'),
              Type.Literal('m5zn.large'),
              Type.Literal('m5zn.xlarge'),
              Type.Literal('m5zn.2xlarge'),
              Type.Literal('m5zn.3xlarge'),
              Type.Literal('m5zn.6xlarge'),
              Type.Literal('m5zn.12xlarge'),
              Type.Literal('m5zn.metal'),
              Type.Literal('m6a.large'),
              Type.Literal('m6a.xlarge'),
              Type.Literal('m6a.2xlarge'),
              Type.Literal('m6a.4xlarge'),
              Type.Literal('m6a.8xlarge'),
              Type.Literal('m6a.12xlarge'),
              Type.Literal('m6a.16xlarge'),
              Type.Literal('m6a.24xlarge'),
              Type.Literal('m6a.32xlarge'),
              Type.Literal('m6a.48xlarge'),
              Type.Literal('m6g.metal'),
              Type.Literal('m6g.medium'),
              Type.Literal('m6g.large'),
              Type.Literal('m6g.xlarge'),
              Type.Literal('m6g.2xlarge'),
              Type.Literal('m6g.4xlarge'),
              Type.Literal('m6g.8xlarge'),
              Type.Literal('m6g.12xlarge'),
              Type.Literal('m6g.16xlarge'),
              Type.Literal('m6gd.metal'),
              Type.Literal('m6gd.medium'),
              Type.Literal('m6gd.large'),
              Type.Literal('m6gd.xlarge'),
              Type.Literal('m6gd.2xlarge'),
              Type.Literal('m6gd.4xlarge'),
              Type.Literal('m6gd.8xlarge'),
              Type.Literal('m6gd.12xlarge'),
              Type.Literal('m6gd.16xlarge'),
              Type.Literal('m6i.large'),
              Type.Literal('m6i.xlarge'),
              Type.Literal('m6i.2xlarge'),
              Type.Literal('m6i.4xlarge'),
              Type.Literal('m6i.8xlarge'),
              Type.Literal('m6i.12xlarge'),
              Type.Literal('m6i.16xlarge'),
              Type.Literal('m6i.24xlarge'),
              Type.Literal('m6i.32xlarge'),
              Type.Literal('m6i.metal'),
              Type.Literal('mac1.metal'),
              Type.Literal('p2.xlarge'),
              Type.Literal('p2.8xlarge'),
              Type.Literal('p2.16xlarge'),
              Type.Literal('p3.2xlarge'),
              Type.Literal('p3.8xlarge'),
              Type.Literal('p3.16xlarge'),
              Type.Literal('p3dn.24xlarge'),
              Type.Literal('p4d.24xlarge'),
              Type.Literal('r3.large'),
              Type.Literal('r3.xlarge'),
              Type.Literal('r3.2xlarge'),
              Type.Literal('r3.4xlarge'),
              Type.Literal('r3.8xlarge'),
              Type.Literal('r4.large'),
              Type.Literal('r4.xlarge'),
              Type.Literal('r4.2xlarge'),
              Type.Literal('r4.4xlarge'),
              Type.Literal('r4.8xlarge'),
              Type.Literal('r4.16xlarge'),
              Type.Literal('r5.large'),
              Type.Literal('r5.xlarge'),
              Type.Literal('r5.2xlarge'),
              Type.Literal('r5.4xlarge'),
              Type.Literal('r5.8xlarge'),
              Type.Literal('r5.12xlarge'),
              Type.Literal('r5.16xlarge'),
              Type.Literal('r5.24xlarge'),
              Type.Literal('r5.metal'),
              Type.Literal('r5a.large'),
              Type.Literal('r5a.xlarge'),
              Type.Literal('r5a.2xlarge'),
              Type.Literal('r5a.4xlarge'),
              Type.Literal('r5a.8xlarge'),
              Type.Literal('r5a.12xlarge'),
              Type.Literal('r5a.16xlarge'),
              Type.Literal('r5a.24xlarge'),
              Type.Literal('r5ad.large'),
              Type.Literal('r5ad.xlarge'),
              Type.Literal('r5ad.2xlarge'),
              Type.Literal('r5ad.4xlarge'),
              Type.Literal('r5ad.8xlarge'),
              Type.Literal('r5ad.12xlarge'),
              Type.Literal('r5ad.16xlarge'),
              Type.Literal('r5ad.24xlarge'),
              Type.Literal('r5b.large'),
              Type.Literal('r5b.xlarge'),
              Type.Literal('r5b.2xlarge'),
              Type.Literal('r5b.4xlarge'),
              Type.Literal('r5b.8xlarge'),
              Type.Literal('r5b.12xlarge'),
              Type.Literal('r5b.16xlarge'),
              Type.Literal('r5b.24xlarge'),
              Type.Literal('r5b.metal'),
              Type.Literal('r5d.large'),
              Type.Literal('r5d.xlarge'),
              Type.Literal('r5d.2xlarge'),
              Type.Literal('r5d.4xlarge'),
              Type.Literal('r5d.8xlarge'),
              Type.Literal('r5d.12xlarge'),
              Type.Literal('r5d.16xlarge'),
              Type.Literal('r5d.24xlarge'),
              Type.Literal('r5d.metal'),
              Type.Literal('r5dn.large'),
              Type.Literal('r5dn.xlarge'),
              Type.Literal('r5dn.2xlarge'),
              Type.Literal('r5dn.4xlarge'),
              Type.Literal('r5dn.8xlarge'),
              Type.Literal('r5dn.12xlarge'),
              Type.Literal('r5dn.16xlarge'),
              Type.Literal('r5dn.24xlarge'),
              Type.Literal('r5dn.metal'),
              Type.Literal('r5n.large'),
              Type.Literal('r5n.xlarge'),
              Type.Literal('r5n.2xlarge'),
              Type.Literal('r5n.4xlarge'),
              Type.Literal('r5n.8xlarge'),
              Type.Literal('r5n.12xlarge'),
              Type.Literal('r5n.16xlarge'),
              Type.Literal('r5n.24xlarge'),
              Type.Literal('r5n.metal'),
              Type.Literal('r6g.medium'),
              Type.Literal('r6g.large'),
              Type.Literal('r6g.xlarge'),
              Type.Literal('r6g.2xlarge'),
              Type.Literal('r6g.4xlarge'),
              Type.Literal('r6g.8xlarge'),
              Type.Literal('r6g.12xlarge'),
              Type.Literal('r6g.16xlarge'),
              Type.Literal('r6g.metal'),
              Type.Literal('r6gd.medium'),
              Type.Literal('r6gd.large'),
              Type.Literal('r6gd.xlarge'),
              Type.Literal('r6gd.2xlarge'),
              Type.Literal('r6gd.4xlarge'),
              Type.Literal('r6gd.8xlarge'),
              Type.Literal('r6gd.12xlarge'),
              Type.Literal('r6gd.16xlarge'),
              Type.Literal('r6gd.metal'),
              Type.Literal('r6i.large'),
              Type.Literal('r6i.xlarge'),
              Type.Literal('r6i.2xlarge'),
              Type.Literal('r6i.4xlarge'),
              Type.Literal('r6i.8xlarge'),
              Type.Literal('r6i.12xlarge'),
              Type.Literal('r6i.16xlarge'),
              Type.Literal('r6i.24xlarge'),
              Type.Literal('r6i.32xlarge'),
              Type.Literal('r6i.metal'),
              Type.Literal('t1.micro'),
              Type.Literal('t2.nano'),
              Type.Literal('t2.micro'),
              Type.Literal('t2.small'),
              Type.Literal('t2.medium'),
              Type.Literal('t2.large'),
              Type.Literal('t2.xlarge'),
              Type.Literal('t2.2xlarge'),
              Type.Literal('t3.nano'),
              Type.Literal('t3.micro'),
              Type.Literal('t3.small'),
              Type.Literal('t3.medium'),
              Type.Literal('t3.large'),
              Type.Literal('t3.xlarge'),
              Type.Literal('t3.2xlarge'),
              Type.Literal('t3a.nano'),
              Type.Literal('t3a.micro'),
              Type.Literal('t3a.small'),
              Type.Literal('t3a.medium'),
              Type.Literal('t3a.large'),
              Type.Literal('t3a.xlarge'),
              Type.Literal('t3a.2xlarge'),
              Type.Literal('t4g.nano'),
              Type.Literal('t4g.micro'),
              Type.Literal('t4g.small'),
              Type.Literal('t4g.medium'),
              Type.Literal('t4g.large'),
              Type.Literal('t4g.xlarge'),
              Type.Literal('t4g.2xlarge'),
              Type.Literal('u-6tb1.56xlarge'),
              Type.Literal('u-6tb1.112xlarge'),
              Type.Literal('u-9tb1.112xlarge'),
              Type.Literal('u-12tb1.112xlarge'),
              Type.Literal('u-6tb1.metal'),
              Type.Literal('u-9tb1.metal'),
              Type.Literal('u-12tb1.metal'),
              Type.Literal('u-18tb1.metal'),
              Type.Literal('u-24tb1.metal'),
              Type.Literal('vt1.3xlarge'),
              Type.Literal('vt1.6xlarge'),
              Type.Literal('vt1.24xlarge'),
              Type.Literal('x1.16xlarge'),
              Type.Literal('x1.32xlarge'),
              Type.Literal('x1e.xlarge'),
              Type.Literal('x1e.2xlarge'),
              Type.Literal('x1e.4xlarge'),
              Type.Literal('x1e.8xlarge'),
              Type.Literal('x1e.16xlarge'),
              Type.Literal('x1e.32xlarge'),
              Type.Literal('x2iezn.2xlarge'),
              Type.Literal('x2iezn.4xlarge'),
              Type.Literal('x2iezn.6xlarge'),
              Type.Literal('x2iezn.8xlarge'),
              Type.Literal('x2iezn.12xlarge'),
              Type.Literal('x2iezn.metal'),
              Type.Literal('x2gd.medium'),
              Type.Literal('x2gd.large'),
              Type.Literal('x2gd.xlarge'),
              Type.Literal('x2gd.2xlarge'),
              Type.Literal('x2gd.4xlarge'),
              Type.Literal('x2gd.8xlarge'),
              Type.Literal('x2gd.12xlarge'),
              Type.Literal('x2gd.16xlarge'),
              Type.Literal('x2gd.metal'),
              Type.Literal('z1d.large'),
              Type.Literal('z1d.xlarge'),
              Type.Literal('z1d.2xlarge'),
              Type.Literal('z1d.3xlarge'),
              Type.Literal('z1d.6xlarge'),
              Type.Literal('z1d.12xlarge'),
              Type.Literal('z1d.metal'),
              Type.Literal('x2idn.16xlarge'),
              Type.Literal('x2idn.24xlarge'),
              Type.Literal('x2idn.32xlarge'),
              Type.Literal('x2iedn.xlarge'),
              Type.Literal('x2iedn.2xlarge'),
              Type.Literal('x2iedn.4xlarge'),
              Type.Literal('x2iedn.8xlarge'),
              Type.Literal('x2iedn.16xlarge'),
              Type.Literal('x2iedn.24xlarge'),
              Type.Literal('x2iedn.32xlarge'),
              Type.Literal('c6a.large'),
              Type.Literal('c6a.xlarge'),
              Type.Literal('c6a.2xlarge'),
              Type.Literal('c6a.4xlarge'),
              Type.Literal('c6a.8xlarge'),
              Type.Literal('c6a.12xlarge'),
              Type.Literal('c6a.16xlarge'),
              Type.Literal('c6a.24xlarge'),
              Type.Literal('c6a.32xlarge'),
              Type.Literal('c6a.48xlarge'),
              Type.Literal('c6a.metal'),
              Type.Literal('m6a.metal'),
              Type.Literal('i4i.large'),
              Type.Literal('i4i.xlarge'),
              Type.Literal('i4i.2xlarge'),
              Type.Literal('i4i.4xlarge'),
              Type.Literal('i4i.8xlarge'),
              Type.Literal('i4i.16xlarge'),
              Type.Literal('i4i.32xlarge'),
              Type.Literal('i4i.metal'),
              Type.Literal('x2idn.metal'),
              Type.Literal('x2iedn.metal'),
              Type.Literal('c7g.medium'),
              Type.Literal('c7g.large'),
              Type.Literal('c7g.xlarge'),
              Type.Literal('c7g.2xlarge'),
              Type.Literal('c7g.4xlarge'),
              Type.Literal('c7g.8xlarge'),
              Type.Literal('c7g.12xlarge'),
              Type.Literal('c7g.16xlarge'),
              Type.Literal('mac2.metal'),
              Type.Literal('c6id.large'),
              Type.Literal('c6id.xlarge'),
              Type.Literal('c6id.2xlarge'),
              Type.Literal('c6id.4xlarge'),
              Type.Literal('c6id.8xlarge'),
              Type.Literal('c6id.12xlarge'),
              Type.Literal('c6id.16xlarge'),
              Type.Literal('c6id.24xlarge'),
              Type.Literal('c6id.32xlarge'),
              Type.Literal('c6id.metal'),
              Type.Literal('m6id.large'),
              Type.Literal('m6id.xlarge'),
              Type.Literal('m6id.2xlarge'),
              Type.Literal('m6id.4xlarge'),
              Type.Literal('m6id.8xlarge'),
              Type.Literal('m6id.12xlarge'),
              Type.Literal('m6id.16xlarge'),
              Type.Literal('m6id.24xlarge'),
              Type.Literal('m6id.32xlarge'),
              Type.Literal('m6id.metal'),
              Type.Literal('r6id.large'),
              Type.Literal('r6id.xlarge'),
              Type.Literal('r6id.2xlarge'),
              Type.Literal('r6id.4xlarge'),
              Type.Literal('r6id.8xlarge'),
              Type.Literal('r6id.12xlarge'),
              Type.Literal('r6id.16xlarge'),
              Type.Literal('r6id.24xlarge'),
              Type.Literal('r6id.32xlarge'),
              Type.Literal('r6id.metal'),
              Type.Literal('r6a.large'),
              Type.Literal('r6a.xlarge'),
              Type.Literal('r6a.2xlarge'),
              Type.Literal('r6a.4xlarge'),
              Type.Literal('r6a.8xlarge'),
              Type.Literal('r6a.12xlarge'),
              Type.Literal('r6a.16xlarge'),
              Type.Literal('r6a.24xlarge'),
              Type.Literal('r6a.32xlarge'),
              Type.Literal('r6a.48xlarge'),
              Type.Literal('r6a.metal'),
              Type.Literal('p4de.24xlarge'),
              Type.Literal('u-3tb1.56xlarge'),
              Type.Literal('u-18tb1.112xlarge'),
              Type.Literal('u-24tb1.112xlarge'),
              Type.Literal('trn1.2xlarge'),
              Type.Literal('trn1.32xlarge'),
              Type.Literal('hpc6id.32xlarge'),
              Type.Literal('c6in.large'),
              Type.Literal('c6in.xlarge'),
              Type.Literal('c6in.2xlarge'),
              Type.Literal('c6in.4xlarge'),
              Type.Literal('c6in.8xlarge'),
              Type.Literal('c6in.12xlarge'),
              Type.Literal('c6in.16xlarge'),
              Type.Literal('c6in.24xlarge'),
              Type.Literal('c6in.32xlarge'),
              Type.Literal('m6in.large'),
              Type.Literal('m6in.xlarge'),
              Type.Literal('m6in.2xlarge'),
              Type.Literal('m6in.4xlarge'),
              Type.Literal('m6in.8xlarge'),
              Type.Literal('m6in.12xlarge'),
              Type.Literal('m6in.16xlarge'),
              Type.Literal('m6in.24xlarge'),
              Type.Literal('m6in.32xlarge'),
              Type.Literal('m6idn.large'),
              Type.Literal('m6idn.xlarge'),
              Type.Literal('m6idn.2xlarge'),
              Type.Literal('m6idn.4xlarge'),
              Type.Literal('m6idn.8xlarge'),
              Type.Literal('m6idn.12xlarge'),
              Type.Literal('m6idn.16xlarge'),
              Type.Literal('m6idn.24xlarge'),
              Type.Literal('m6idn.32xlarge'),
              Type.Literal('r6in.large'),
              Type.Literal('r6in.xlarge'),
              Type.Literal('r6in.2xlarge'),
              Type.Literal('r6in.4xlarge'),
              Type.Literal('r6in.8xlarge'),
              Type.Literal('r6in.12xlarge'),
              Type.Literal('r6in.16xlarge'),
              Type.Literal('r6in.24xlarge'),
              Type.Literal('r6in.32xlarge'),
              Type.Literal('r6idn.large'),
              Type.Literal('r6idn.xlarge'),
              Type.Literal('r6idn.2xlarge'),
              Type.Literal('r6idn.4xlarge'),
              Type.Literal('r6idn.8xlarge'),
              Type.Literal('r6idn.12xlarge'),
              Type.Literal('r6idn.16xlarge'),
              Type.Literal('r6idn.24xlarge'),
              Type.Literal('r6idn.32xlarge'),
              Type.Literal('c7g.metal'),
              Type.Literal('m7g.medium'),
              Type.Literal('m7g.large'),
              Type.Literal('m7g.xlarge'),
              Type.Literal('m7g.2xlarge'),
              Type.Literal('m7g.4xlarge'),
              Type.Literal('m7g.8xlarge'),
              Type.Literal('m7g.12xlarge'),
              Type.Literal('m7g.16xlarge'),
              Type.Literal('m7g.metal'),
              Type.Literal('r7g.medium'),
              Type.Literal('r7g.large'),
              Type.Literal('r7g.xlarge'),
              Type.Literal('r7g.2xlarge'),
              Type.Literal('r7g.4xlarge'),
              Type.Literal('r7g.8xlarge'),
              Type.Literal('r7g.12xlarge'),
              Type.Literal('r7g.16xlarge'),
              Type.Literal('r7g.metal'),
              Type.Literal('c6in.metal'),
              Type.Literal('m6in.metal'),
              Type.Literal('m6idn.metal'),
              Type.Literal('r6in.metal'),
              Type.Literal('r6idn.metal'),
            ]),
          ),
          Ipv6AddressCount: Type.Optional(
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
          Ipv6Address: Type.Optional(
            Type.Array(Type.Intersect([InstanceIpv6AddressSchema, Type.Any()])),
          ),
          KernelId: Type.Optional(Type.String()),
          KeyName: Type.Optional(Type.String()),
          MaxCount: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          MinCount: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Monitoring: Type.Optional(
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
          ),
          Placement: Type.Optional(
            Type.Object(
              {
                AvailabilityZone: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                    }),
                  ]),
                ),
                Affinity: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                    }),
                  ]),
                ),
                GroupName: Type.Optional(
                  Type.Intersect([
                    PlacementGroupNameSchema,
                    Type.Any({
                      description:
                        "The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.",
                    }),
                  ]),
                ),
                PartitionNumber: Type.Optional(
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
                        '<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                    }),
                  ]),
                ),
                HostId: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                    }),
                  ]),
                ),
                Tenancy: Type.Optional(
                  Type.Intersect([
                    TenancySchema,
                    Type.Any({
                      description:
                        '<p>The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>',
                    }),
                  ]),
                ),
                SpreadDomain: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'Reserved for future use.' }),
                  ]),
                ),
                HostResourceGroupArn: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                    }),
                  ]),
                ),
                GroupId: Type.Optional(
                  Type.Intersect([
                    PlacementGroupIdSchema,
                    Type.Any({
                      description:
                        "The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.",
                    }),
                  ]),
                ),
              },
              { description: 'Describes the placement of an instance.' },
            ),
          ),
          RamdiskId: Type.Optional(Type.String()),
          SecurityGroupId: Type.Optional(
            Type.Array(Type.Intersect([SecurityGroupIdSchema, Type.Any()])),
          ),
          SecurityGroup: Type.Optional(
            Type.Array(Type.Intersect([SecurityGroupNameSchema, Type.Any()])),
          ),
          SubnetId: Type.Optional(Type.String()),
          UserData: Type.Optional(Type.String()),
          AdditionalInfo: Type.Optional(Type.String()),
          ClientToken: Type.Optional(Type.String()),
          DisableApiTermination: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
          EbsOptimized: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          IamInstanceProfile: Type.Optional(
            Type.Object(
              {
                Arn: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description: 'The Amazon Resource Name (ARN) of the instance profile.',
                    }),
                  ]),
                ),
                Name: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The name of the instance profile.' }),
                  ]),
                ),
              },
              { description: 'Describes an IAM instance profile.' },
            ),
          ),
          InstanceInitiatedShutdownBehavior: Type.Optional(
            Type.Union([Type.Literal('stop'), Type.Literal('terminate')]),
          ),
          NetworkInterface: Type.Optional(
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
          ),
          PrivateIpAddress: Type.Optional(Type.String()),
          ElasticGpuSpecification: Type.Optional(
            Type.Array(Type.Intersect([ElasticGpuSpecificationSchema, Type.Any()])),
          ),
          ElasticInferenceAccelerator: Type.Optional(
            Type.Array(
              Type.Intersect([
                Type.Object(
                  {
                    Type: Type.Intersect([
                      StringSchema,
                      Type.Any({
                        description:
                          ' The type of elastic inference accelerator. The possible values are <code>eia1.medium</code>, <code>eia1.large</code>, <code>eia1.xlarge</code>, <code>eia2.medium</code>, <code>eia2.large</code>, and <code>eia2.xlarge</code>. ',
                      }),
                    ]),
                    Count: Type.Optional(
                      Type.Intersect([
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 1,
                            () => 'must be >= 1',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Any({
                          description:
                            '<p> The number of elastic inference accelerators to attach to the instance. </p> <p>Default: 1</p>',
                        }),
                      ]),
                    ),
                  },
                  { description: ' Describes an elastic inference accelerator. ' },
                ),
                Type.Any(),
              ]),
            ),
          ),
          TagSpecification: Type.Optional(
            Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
          ),
          LaunchTemplate: Type.Optional(
            Type.Object(
              {
                LaunchTemplateId: Type.Optional(
                  Type.Intersect([
                    LaunchTemplateIdSchema,
                    Type.Any({
                      description:
                        '<p>The ID of the launch template.</p> <p>You must specify the <code>LaunchTemplateId</code> or the <code>LaunchTemplateName</code>, but not both.</p>',
                    }),
                  ]),
                ),
                LaunchTemplateName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The name of the launch template.</p> <p>You must specify the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p>',
                    }),
                  ]),
                ),
                Version: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The launch template version number, <code>$Latest</code>, or <code>$Default</code>.</p> <p>If the value is <code>$Latest</code>, Amazon EC2 uses the latest version of the launch template.</p> <p>If the value is <code>$Default</code>, Amazon EC2 uses the default version of the launch template.</p> <p>Default: The default version of the launch template.</p>',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The launch template to use. You must specify either the launch template ID or launch template name in the request, but not both.',
              },
            ),
          ),
          InstanceMarketOptions: Type.Optional(
            Type.Object(
              {
                MarketType: Type.Optional(
                  Type.Intersect([MarketTypeSchema, Type.Any({ description: 'The market type.' })]),
                ),
                SpotOptions: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        MaxPrice: Type.Optional(
                          Type.Intersect([
                            StringSchema,
                            Type.Any({
                              description:
                                "<p>The maximum hourly price that you're willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>",
                            }),
                          ]),
                        ),
                        SpotInstanceType: Type.Optional(
                          Type.Intersect([
                            SpotInstanceTypeSchema,
                            Type.Any({
                              description:
                                'The Spot Instance request type. For <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances">RunInstances</a>, persistent Spot Instance requests are only supported when the instance interruption behavior is either <code>hibernate</code> or <code>stop</code>.',
                            }),
                          ]),
                        ),
                        BlockDurationMinutes: Type.Optional(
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
                            Type.Any({ description: 'Deprecated.' }),
                          ]),
                        ),
                        ValidUntil: Type.Optional(
                          Type.Intersect([
                            DateTimeSchema,
                            Type.Any({
                              description:
                                '<p>The end date of the request, in UTC format (<i>YYYY</i>-<i>MM</i>-<i>DD</i>T<i>HH</i>:<i>MM</i>:<i>SS</i>Z). Supported only for persistent requests.</p> <ul> <li> <p>For a persistent request, the request remains active until the <code>ValidUntil</code> date and time is reached. Otherwise, the request remains active until you cancel it.</p> </li> <li> <p>For a one-time request, <code>ValidUntil</code> is not supported. The request remains active until all instances launch or you cancel the request.</p> </li> </ul>',
                            }),
                          ]),
                        ),
                        InstanceInterruptionBehavior: Type.Optional(
                          Type.Intersect([
                            InstanceInterruptionBehaviorSchema,
                            Type.Any({
                              description:
                                'The behavior when a Spot Instance is interrupted. The default is <code>terminate</code>.',
                            }),
                          ]),
                        ),
                      },
                      { description: 'The options for Spot Instances.' },
                    ),
                    Type.Any({ description: 'The options for Spot Instances.' }),
                  ]),
                ),
              },
              { description: 'Describes the market (purchasing) option for the instances.' },
            ),
          ),
          CreditSpecification: Type.Optional(
            Type.Object(
              {
                CpuCredits: Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      '<p>The credit option for CPU usage of a T instance.</p> <p>Valid values: <code>standard</code> | <code>unlimited</code> </p>',
                  }),
                ]),
              },
              { description: 'The credit option for CPU usage of a T instance.' },
            ),
          ),
          CpuOptions: Type.Optional(
            Type.Object(
              {
                CoreCount: Type.Optional(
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
                    Type.Any({ description: 'The number of CPU cores for the instance.' }),
                  ]),
                ),
                ThreadsPerCore: Type.Optional(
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
                        'The number of threads per CPU core. To disable multithreading for the instance, specify a value of <code>1</code>. Otherwise, specify the default value of <code>2</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The CPU options for the instance. Both the core count and threads per core must be specified in the request.',
              },
            ),
          ),
          CapacityReservationSpecification: Type.Optional(
            Type.Object(
              {
                CapacityReservationPreference: Type.Optional(
                  Type.Intersect([
                    CapacityReservationPreferenceSchema,
                    Type.Any({
                      description:
                        "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
                    }),
                  ]),
                ),
                CapacityReservationTarget: Type.Optional(
                  Type.Intersect([
                    CapacityReservationTargetSchema,
                    Type.Any({
                      description:
                        'Information about the target Capacity Reservation or Capacity Reservation group.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  "<p>Describes an instance's Capacity Reservation targeting option. You can specify only one parameter at a time. If you specify <code>CapacityReservationPreference</code> and <code>CapacityReservationTarget</code>, the request fails.</p> <p>Use the <code>CapacityReservationPreference</code> parameter to configure the instance to run as an On-Demand Instance or to run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a specific Capacity Reservation or a Capacity Reservation group.</p>",
              },
            ),
          ),
          HibernationOptions: Type.Optional(
            Type.Object(
              {
                Configured: Type.Optional(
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
                        '<p>If you set this parameter to <code>true</code>, your instance is enabled for hibernation.</p> <p>Default: <code>false</code> </p>',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Indicates whether your instance is configured for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#hibernating-prerequisites">hibernation prerequisites</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate your instance</a> in the <i>Amazon EC2 User Guide</i>.',
              },
            ),
          ),
          LicenseSpecification: Type.Optional(
            Type.Array(Type.Intersect([LicenseConfigurationRequestSchema, Type.Any()])),
          ),
          MetadataOptions: Type.Optional(
            Type.Object(
              {
                HttpTokens: Type.Optional(
                  Type.Intersect([
                    HttpTokensStateSchema,
                    Type.Any({
                      description:
                        '<p>IMDSv2 uses token-backed sessions. Set the use of HTTP tokens to <code>optional</code> (in other words, set the use of IMDSv2 to <code>optional</code>) or <code>required</code> (in other words, set the use of IMDSv2 to <code>required</code>).</p> <ul> <li> <p> <code>optional</code> - When IMDSv2 is optional, you can choose to retrieve instance metadata with or without a session token in your request. If you retrieve the IAM role credentials without a token, the IMDSv1 role credentials are returned. If you retrieve the IAM role credentials using a valid session token, the IMDSv2 role credentials are returned.</p> </li> <li> <p> <code>required</code> - When IMDSv2 is required, you must send a session token with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns IMDSv2 credentials; IMDSv1 credentials are not available.</p> </li> </ul> <p>Default: <code>optional</code> </p>',
                    }),
                  ]),
                ),
                HttpPutResponseHopLimit: Type.Optional(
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
                        '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p> <p>Possible values: Integers from 1 to 64</p>',
                    }),
                  ]),
                ),
                HttpEndpoint: Type.Optional(
                  Type.Intersect([
                    InstanceMetadataEndpointStateSchema,
                    Type.Any({
                      description:
                        '<p>Enables or disables the HTTP metadata endpoint on your instances.</p> <p>If you specify a value of <code>disabled</code>, you cannot access your instance metadata.</p> <p>Default: <code>enabled</code> </p>',
                    }),
                  ]),
                ),
                HttpProtocolIpv6: Type.Optional(
                  Type.Intersect([
                    InstanceMetadataProtocolStateSchema,
                    Type.Any({
                      description:
                        'Enables or disables the IPv6 endpoint for the instance metadata service.',
                    }),
                  ]),
                ),
                InstanceMetadataTags: Type.Optional(
                  Type.Intersect([
                    InstanceMetadataTagsStateSchema,
                    Type.Any({
                      description:
                        '<p>Set to <code>enabled</code> to allow access to instance tags from the instance metadata. Set to <code>disabled</code> to turn off access to instance tags from the instance metadata. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#work-with-tags-in-IMDS">Work with instance tags using the instance metadata</a>.</p> <p>Default: <code>disabled</code> </p>',
                    }),
                  ]),
                ),
              },
              { description: 'The metadata options for the instance.' },
            ),
          ),
          EnclaveOptions: Type.Optional(
            Type.Object(
              {
                Enabled: Type.Optional(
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
                        'To enable the instance for Amazon Web Services Nitro Enclaves, set this parameter to <code>true</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html"> What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.',
              },
            ),
          ),
          PrivateDnsNameOptions: Type.Optional(
            Type.Object(
              {
                HostnameType: Type.Optional(
                  Type.Intersect([
                    HostnameTypeSchema,
                    Type.Any({
                      description:
                        'The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address. For IPv6 only subnets, an instance DNS name must be based on the instance ID. For dual-stack subnets, you can specify whether DNS names use the instance IPv4 address or the instance ID.',
                    }),
                  ]),
                ),
                EnableResourceNameDnsARecord: Type.Optional(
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
                        'Indicates whether to respond to DNS queries for instance hostnames with DNS A records.',
                    }),
                  ]),
                ),
                EnableResourceNameDnsAAAARecord: Type.Optional(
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
                        'Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.',
                    }),
                  ]),
                ),
              },
              { description: 'Describes the options for instance hostnames.' },
            ),
          ),
          MaintenanceOptions: Type.Optional(
            Type.Object(
              {
                AutoRecovery: Type.Optional(
                  Type.Intersect([
                    InstanceAutoRecoveryStateSchema,
                    Type.Any({
                      description:
                        'Disables the automatic recovery behavior of your instance or sets it to default. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery">Simplified automatic recovery</a>.',
                    }),
                  ]),
                ),
              },
              { description: 'The maintenance options for the instance.' },
            ),
          ),
          DisableApiStop: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Action: Type.Literal('RunInstances'),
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
    '/#Action=RunInstances',
    describeRoute({
      operationId: 'POST_RunInstances',
      description:
        '<p>Launches the specified number of instances using an AMI for which you have permissions.</p> <p>You can specify a number of options, or leave the default options. The following rules apply:</p> <ul> <li> <p>[EC2-VPC] If you don\'t specify a subnet ID, we choose a default subnet from your default VPC for you. If you don\'t have a default VPC, you must specify a subnet ID in the request.</p> </li> <li> <p>[EC2-Classic] If don\'t specify an Availability Zone, we choose one for you.</p> </li> <li> <p>Some instance types must be launched into a VPC. If you do not have a default VPC, or if you do not specify a subnet ID, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-vpc.html#vpc-only-instance-types">Instance types available only in a VPC</a>.</p> </li> <li> <p>[EC2-VPC] All instances have a network interface with a primary private IPv4 address. If you don\'t specify this address, we choose one from the IPv4 range of your subnet.</p> </li> <li> <p>Not all instance types support IPv6 addresses. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a>.</p> </li> <li> <p>If you don\'t specify a security group ID, we use the default security group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Security groups</a>.</p> </li> <li> <p>If any of the AMIs have a product code attached for which the user has not subscribed, the request fails.</p> </li> </ul> <p>You can create a <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">launch template</a>, which is a resource that contains the parameters to launch an instance. When you launch an instance using <a>RunInstances</a>, you can specify the launch template instead of specifying the launch parameters.</p> <p>To ensure faster instance launches, break up large requests into smaller batches. For example, create five separate launch requests for 100 instances each instead of one launch request for 500 instances.</p> <p>An instance is ready for you to use when it\'s in the <code>running</code> state. You can check the state of your instance using <a>DescribeInstances</a>. You can tag instances and EBS volumes during launch, after launch, or both. For more information, see <a>CreateTags</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a>.</p> <p>Linux instances have access to the public key of the key pair at boot. You can use this key to provide secure access to the instance. Amazon EC2 public images use this feature to provide secure access without passwords. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Key pairs</a>.</p> <p>For troubleshooting, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_InstanceStraightToTerminated.html">What to do if an instance immediately terminates</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html">Troubleshooting connecting to your instance</a>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(ReservationSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('RunInstances'), Version: Type.Literal('2016-11-15') }),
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
