import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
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
  ScheduledInstancesSecurityGroupIdSetSchema,
  ScheduledInstancesIpv6AddressListSchema,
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RunScheduledInstancesResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          LaunchSpecification: Type.Object(
            {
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
                                          'Indicates whether the volume is deleted on instance termination.',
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
                                          'Indicates whether the volume is encrypted. You can attached encrypted volumes only to instances that support them.',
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
                                          '<p>The number of I/O operations per second (IOPS) to provision for an <code>io1</code> or <code>io2</code> volume, with a maximum ratio of 50 IOPS/GiB for <code>io1</code>, and 500 IOPS/GiB for <code>io2</code>. Range is 100 to 64,000 IOPS for volumes in most Regions. Maximum IOPS of 64,000 is guaranteed only on <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>This parameter is valid only for Provisioned IOPS SSD (<code>io1</code> and <code>io2</code>) volumes.</p>',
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
                                          "<p>The size of the volume, in GiB.</p> <p>Default: If you're creating the volume from a snapshot and don't specify a volume size, the default is the snapshot size.</p>",
                                      }),
                                    ]),
                                  ),
                                  VolumeType: Type.Optional(
                                    Type.Intersect([
                                      StringSchema,
                                      Type.Any({
                                        description:
                                          '<p>The volume type. <code>gp2</code> for General Purpose SSD, <code>io1</code> or <code> io2</code> for Provisioned IOPS SSD, Throughput Optimized HDD for <code>st1</code>, Cold HDD for <code>sc1</code>, or <code>standard</code> for Magnetic.</p> <p>Default: <code>gp2</code> </p>',
                                      }),
                                    ]),
                                  ),
                                },
                                {
                                  description: 'Describes an EBS volume for a Scheduled Instance.',
                                },
                              ),
                              Type.Any({
                                description:
                                  'Parameters used to set up EBS volumes automatically when the instance is launched.',
                              }),
                            ]),
                          ),
                          NoDevice: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  'To omit the device from the block device mapping, specify an empty string.',
                              }),
                            ]),
                          ),
                          VirtualName: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  '<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with two available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>',
                              }),
                            ]),
                          ),
                        },
                        {
                          description: 'Describes a block device mapping for a Scheduled Instance.',
                        },
                      ),
                      Type.Any(),
                    ]),
                  ),
                  Type.Any({ description: 'The block device mapping entries.' }),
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
                      "<p>Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.</p> <p>Default: <code>false</code> </p>",
                  }),
                ]),
              ),
              IamInstanceProfile: Type.Optional(
                Type.Intersect([
                  ScheduledInstancesIamInstanceProfileSchema,
                  Type.Any({ description: 'The IAM instance profile.' }),
                ]),
              ),
              ImageId: Type.Intersect([
                ImageIdSchema,
                Type.Any({ description: 'The ID of the Amazon Machine Image (AMI).' }),
              ]),
              InstanceType: Type.Optional(
                Type.Intersect([StringSchema, Type.Any({ description: 'The instance type.' })]),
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
                          Type.Any({ description: 'Indicates whether monitoring is enabled.' }),
                        ]),
                      ),
                    },
                    {
                      description:
                        'Describes whether monitoring is enabled for a Scheduled Instance.',
                    },
                  ),
                  Type.Any({ description: 'Enable or disable monitoring for the instances.' }),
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
                                  'Indicates whether to assign a public IPv4 address to instances launched in a VPC. The public IPv4 address can only be assigned to a network interface for eth0, and can only be assigned to a new network interface, not an existing one. You cannot specify more than one network interface in the request. If launching into a default subnet, the default value is <code>true</code>.',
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
                                  'Indicates whether to delete the interface when the instance is terminated.',
                              }),
                            ]),
                          ),
                          Description: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({ description: 'The description.' }),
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
                                  'The index of the device for the network interface attachment.',
                              }),
                            ]),
                          ),
                          Groups: Type.Optional(
                            Type.Intersect([
                              ScheduledInstancesSecurityGroupIdSetSchema,
                              Type.Any({ description: 'The IDs of the security groups.' }),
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
                                  'The number of IPv6 addresses to assign to the network interface. The IPv6 addresses are automatically selected from the subnet range.',
                              }),
                            ]),
                          ),
                          Ipv6Addresses: Type.Optional(
                            Type.Intersect([
                              ScheduledInstancesIpv6AddressListSchema,
                              Type.Any({
                                description: 'The specific IPv6 addresses from the subnet range.',
                              }),
                            ]),
                          ),
                          NetworkInterfaceId: Type.Optional(
                            Type.Intersect([
                              NetworkInterfaceIdSchema,
                              Type.Any({ description: 'The ID of the network interface.' }),
                            ]),
                          ),
                          PrivateIpAddress: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  'The IPv4 address of the network interface within the subnet.',
                              }),
                            ]),
                          ),
                          PrivateIpAddressConfigs: Type.Optional(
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
                                              'Indicates whether this is a primary IPv4 address. Otherwise, this is a secondary IPv4 address.',
                                          }),
                                        ]),
                                      ),
                                      PrivateIpAddress: Type.Optional(
                                        Type.Intersect([
                                          StringSchema,
                                          Type.Any({ description: 'The IPv4 address.' }),
                                        ]),
                                      ),
                                    },
                                    {
                                      description:
                                        'Describes a private IPv4 address for a Scheduled Instance.',
                                    },
                                  ),
                                  Type.Any(),
                                ]),
                              ),
                              Type.Any({ description: 'The private IPv4 addresses.' }),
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
                                description: 'The number of secondary private IPv4 addresses.',
                              }),
                            ]),
                          ),
                          SubnetId: Type.Optional(
                            Type.Intersect([
                              SubnetIdSchema,
                              Type.Any({ description: 'The ID of the subnet.' }),
                            ]),
                          ),
                        },
                        { description: 'Describes a network interface for a Scheduled Instance.' },
                      ),
                      Type.Any(),
                    ]),
                  ),
                  Type.Any({ description: 'The network interfaces.' }),
                ]),
              ),
              Placement: Type.Optional(
                Type.Intersect([
                  ScheduledInstancesPlacementSchema,
                  Type.Any({ description: 'The placement information.' }),
                ]),
              ),
              RamdiskId: Type.Optional(
                Type.Intersect([
                  RamdiskIdSchema,
                  Type.Any({ description: 'The ID of the RAM disk.' }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  ScheduledInstancesSecurityGroupIdSetSchema,
                  Type.Any({ description: 'The IDs of the security groups.' }),
                ]),
              ),
              SubnetId: Type.Optional(
                Type.Intersect([
                  SubnetIdSchema,
                  Type.Any({
                    description: 'The ID of the subnet in which to launch the instances.',
                  }),
                ]),
              ),
              UserData: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The base64-encoded MIME user data.' }),
                ]),
              ),
            },
            {
              description:
                '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
            },
          ),
          ScheduledInstanceId: Type.String(),
          Action: Type.Literal('RunScheduledInstances'),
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
    '/#Action=RunScheduledInstances',
    describeRoute({
      operationId: 'POST_RunScheduledInstances',
      description:
        '<p>Launches the specified Scheduled Instances.</p> <p>Before you can launch a Scheduled Instance, you must purchase it and obtain an identifier using <a>PurchaseScheduledInstances</a>.</p> <p>You must launch a Scheduled Instance during its scheduled time period. You can\'t stop or reboot a Scheduled Instance, but you can terminate it as needed. If you terminate a Scheduled Instance before the current scheduled time period ends, you can launch it again after a few minutes. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-scheduled-instances.html">Scheduled Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RunScheduledInstancesResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RunScheduledInstances'),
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
