import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  SubnetIdSchema,
  KernelIdSchema,
  LaunchTemplateIamInstanceProfileSpecificationRequestSchema,
  ImageIdSchema,
  InstanceTypeSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  ShutdownBehaviorSchema,
  LaunchTemplateTagSpecificationRequestListSchema,
  ElasticGpuSpecificationListSchema,
  SecurityGroupIdStringListSchema,
  SecurityGroupStringListSchema,
  CreditSpecificationRequestSchema,
  LaunchTemplateCapacityReservationSpecificationRequestSchema,
  LaunchTemplateLicenseSpecificationListRequestSchema,
  LaunchTemplateInstanceMaintenanceOptionsRequestSchema,
  CreateLaunchTemplateVersionResultSchema,
  NetworkInterfaceIdSchema,
  DedicatedHostIdSchema,
  PlacementGroupNameSchema,
  PlacementGroupIdSchema,
  DateTimeSchema,
  SnapshotIdSchema,
  CpuManufacturerSetSchema,
  ExcludedInstanceTypeSetSchema,
  InstanceGenerationSetSchema,
  BareMetalSchema,
  BurstablePerformanceSchema,
  LocalStorageSchema,
  LocalStorageTypeSetSchema,
  AcceleratorTypeSetSchema,
  AcceleratorManufacturerSetSchema,
  AcceleratorNameSetSchema,
  AllowedInstanceTypeSetSchema,
  InstanceInterruptionBehaviorSchema,
  TenancySchema,
  MarketTypeSchema,
  HostnameTypeSchema,
  KmsKeyIdSchema,
  Ipv4PrefixListSchema,
  Ipv6PrefixListSchema,
  VolumeTypeSchema,
  InstanceIpv6AddressListRequestSchema,
  LaunchTemplateHttpTokensStateSchema,
  LaunchTemplateInstanceMetadataEndpointStateSchema,
  LaunchTemplateInstanceMetadataProtocolIpv6Schema,
  LaunchTemplateInstanceMetadataTagsStateSchema,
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

export const actionCreateLaunchTemplateVersionHandler = new Hono()
  .get(
    '/#Action=CreateLaunchTemplateVersion',
    describeRoute({
      operationId: 'GET_CreateLaunchTemplateVersion',
      description:
        '<p>Creates a new version of a launch template. You can specify an existing version of launch template from which to base the new version.</p> <p>Launch template versions are numbered in the order in which they are created. You cannot specify, change, or replace the numbering of launch template versions.</p> <p>Launch templates are immutable; after you create a launch template, you can\'t modify it. Instead, you can create a new version of the launch template that includes any changes you require.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#manage-launch-template-versions">Modify a launch template (manage launch template versions)</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateLaunchTemplateVersionResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          ClientToken: Type.Optional(Type.String()),
          LaunchTemplateId: Type.Optional(Type.String()),
          LaunchTemplateName: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+', minLength: 3, maxLength: 128 }),
          ),
          SourceVersion: Type.Optional(Type.String()),
          VersionDescription: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
          LaunchTemplateData: Type.Object(
            {
              KernelId: Type.Optional(
                Type.Intersect([
                  KernelIdSchema,
                  Type.Any({
                    description:
                      '<p>The ID of the kernel.</p> <important> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html">User provided kernels</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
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
                      "Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal Amazon EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.",
                  }),
                ]),
              ),
              IamInstanceProfile: Type.Optional(
                Type.Intersect([
                  LaunchTemplateIamInstanceProfileSpecificationRequestSchema,
                  Type.Any({
                    description:
                      'The name or Amazon Resource Name (ARN) of an IAM instance profile.',
                  }),
                ]),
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
                                description: 'The device name (for example, /dev/sdh or xvdh).',
                              }),
                            ]),
                          ),
                          VirtualName: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  'The virtual device name (ephemeralN). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for ephemeral0 and ephemeral1. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.',
                              }),
                            ]),
                          ),
                          Ebs: Type.Optional(
                            Type.Intersect([
                              Type.Object(
                                {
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
                                          "Indicates whether the EBS volume is encrypted. Encrypted volumes can only be attached to instances that support Amazon EBS encryption. If you are creating a volume from a snapshot, you can't specify an encryption value.",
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
                                        .Decode((value) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                        )
                                        .Encode((value) => (value ? 'true' : 'false')),
                                      Type.Any({
                                        description:
                                          'Indicates whether the EBS volume is deleted on instance termination.',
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
                                          '<p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.</p> <p>The following are the supported values for each volume type:</p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> <li> <p> <code>io2</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> and <code>io2</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS.</p> <p>This parameter is supported for <code>io1</code>, <code>io2</code>, and <code>gp3</code> volumes only. This parameter is not supported for <code>gp2</code>, <code>st1</code>, <code>sc1</code>, or <code>standard</code> volumes.</p>',
                                      }),
                                    ]),
                                  ),
                                  KmsKeyId: Type.Optional(
                                    Type.Intersect([
                                      KmsKeyIdSchema,
                                      Type.Any({
                                        description:
                                          'The ARN of the symmetric Key Management Service (KMS) CMK used for encryption.',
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
                                          '<p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. The following are the supported volumes sizes for each volume type:</p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code> and <code>io2</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul>',
                                      }),
                                    ]),
                                  ),
                                  VolumeType: Type.Optional(
                                    Type.Intersect([
                                      VolumeTypeSchema,
                                      Type.Any({
                                        description:
                                          'The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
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
                                          '<p>The throughput to provision for a <code>gp3</code> volume, with a maximum of 1,000 MiB/s.</p> <p>Valid Range: Minimum value of 125. Maximum value of 1000.</p>',
                                      }),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'The parameters for a block device for an EBS volume.',
                                },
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
                                  'To omit the device from the block device mapping, specify an empty string.',
                              }),
                            ]),
                          ),
                        },
                        { description: 'Describes a block device mapping.' },
                      ),
                      Type.Any(),
                    ]),
                  ),
                  Type.Any({ description: 'The block device mapping.' }),
                ]),
              ),
              NetworkInterfaces: Type.Optional(
                Type.Intersect([
                  Type.Array(
                    Type.Intersect([
                      Type.Object(
                        {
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
                                  '<p>Associates a Carrier IP address with eth0 for a new network interface.</p> <p>Use this option when you launch an instance in a Wavelength Zone and want to associate a Carrier IP address with the network interface. For more information about Carrier IP addresses, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip">Carrier IP addresses</a> in the <i>Wavelength Developer Guide</i>.</p>',
                              }),
                            ]),
                          ),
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
                                  'Associates a public IPv4 address with eth0 for a new network interface.',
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
                                  'Indicates whether the network interface is deleted when the instance is terminated.',
                              }),
                            ]),
                          ),
                          Description: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({ description: 'A description for the network interface.' }),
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
                                  'The device index for the network interface attachment.',
                              }),
                            ]),
                          ),
                          Groups: Type.Optional(
                            Type.Intersect([
                              SecurityGroupIdStringListSchema,
                              Type.Any({ description: 'The IDs of one or more security groups.' }),
                            ]),
                          ),
                          InterfaceType: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  '<p>The type of network interface. To create an Elastic Fabric Adapter (EFA), specify <code>efa</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html">Elastic Fabric Adapter</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you are not creating an EFA, specify <code>interface</code> or omit this parameter.</p> <p>Valid values: <code>interface</code> | <code>efa</code> </p>',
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
                                  "The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. You can't use this option if specifying specific IPv6 addresses.",
                              }),
                            ]),
                          ),
                          Ipv6Addresses: Type.Optional(
                            Type.Intersect([
                              InstanceIpv6AddressListRequestSchema,
                              Type.Any({
                                description:
                                  "One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You can't use this option if you're specifying a number of IPv6 addresses.",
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
                                  'The primary private IPv4 address of the network interface.',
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
                              Type.Any({ description: 'One or more private IPv4 addresses.' }),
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
                                  'The number of secondary private IPv4 addresses to assign to a network interface.',
                              }),
                            ]),
                          ),
                          SubnetId: Type.Optional(
                            Type.Intersect([
                              SubnetIdSchema,
                              Type.Any({
                                description: 'The ID of the subnet for the network interface.',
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
                                  'The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to network card index 0. The default is network card index 0.',
                              }),
                            ]),
                          ),
                          Ipv4Prefixes: Type.Optional(
                            Type.Intersect([
                              Ipv4PrefixListSchema,
                              Type.Any({
                                description:
                                  'One or more IPv4 prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv4PrefixCount</code> option.',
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
                                  'The number of IPv4 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv4Prefix</code> option.',
                              }),
                            ]),
                          ),
                          Ipv6Prefixes: Type.Optional(
                            Type.Intersect([
                              Ipv6PrefixListSchema,
                              Type.Any({
                                description:
                                  'One or more IPv6 prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv6PrefixCount</code> option.',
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
                                  'The number of IPv6 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv6Prefix</code> option.',
                              }),
                            ]),
                          ),
                        },
                        { description: 'The parameters for a network interface.' },
                      ),
                      Type.Any(),
                    ]),
                  ),
                  Type.Any({
                    description:
                      'One or more network interfaces. If you specify a network interface, you must specify any security groups and subnets as part of the network interface.',
                  }),
                ]),
              ),
              ImageId: Type.Optional(
                Type.Intersect([
                  ImageIdSchema,
                  Type.Any({
                    description:
                      '<p>The ID of the AMI. Alternatively, you can specify a Systems Manager parameter, which will resolve to an AMI ID on launch.</p> <p>Valid formats:</p> <ul> <li> <p> <code>ami-17characters00000</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name:version-number</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name:label</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html#using-systems-manager-parameter-to-find-AMI">Use a Systems Manager parameter to find an AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
                  }),
                ]),
              ),
              InstanceType: Type.Optional(
                Type.Intersect([
                  InstanceTypeSchema,
                  Type.Any({
                    description:
                      '<p>The instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you specify <code>InstanceType</code>, you can\'t specify <code>InstanceRequirements</code>.</p>',
                  }),
                ]),
              ),
              KeyName: Type.Optional(
                Type.Intersect([
                  KeyPairNameSchema,
                  Type.Any({
                    description:
                      '<p>The name of the key pair. You can create a key pair using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateKeyPair.html">CreateKeyPair</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportKeyPair.html">ImportKeyPair</a>.</p> <important> <p>If you do not specify a key pair, you can\'t connect to the instance unless you choose an AMI that is configured to allow users another way to log in.</p> </important>',
                  }),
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
                          Type.Any({
                            description:
                              'Specify <code>true</code> to enable detailed monitoring. Otherwise, basic monitoring is enabled.',
                          }),
                        ]),
                      ),
                    },
                    { description: 'Describes the monitoring for the instance.' },
                  ),
                  Type.Any({ description: 'The monitoring for the instance.' }),
                ]),
              ),
              Placement: Type.Optional(
                Type.Intersect([
                  Type.Object(
                    {
                      AvailabilityZone: Type.Optional(
                        Type.Intersect([
                          StringSchema,
                          Type.Any({ description: 'The Availability Zone for the instance.' }),
                        ]),
                      ),
                      Affinity: Type.Optional(
                        Type.Intersect([
                          StringSchema,
                          Type.Any({
                            description:
                              'The affinity setting for an instance on a Dedicated Host.',
                          }),
                        ]),
                      ),
                      GroupName: Type.Optional(
                        Type.Intersect([
                          PlacementGroupNameSchema,
                          Type.Any({
                            description: 'The name of the placement group for the instance.',
                          }),
                        ]),
                      ),
                      HostId: Type.Optional(
                        Type.Intersect([
                          DedicatedHostIdSchema,
                          Type.Any({
                            description: 'The ID of the Dedicated Host for the instance.',
                          }),
                        ]),
                      ),
                      Tenancy: Type.Optional(
                        Type.Intersect([
                          TenancySchema,
                          Type.Any({
                            description:
                              'The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of dedicated runs on single-tenant hardware.',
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
                              'The ARN of the host resource group in which to launch the instances. If you specify a host resource group ARN, omit the <b>Tenancy</b> parameter or set it to <code>host</code>.',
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
                              'The number of the partition the instance should launch in. Valid only if the placement group strategy is set to <code>partition</code>.',
                          }),
                        ]),
                      ),
                      GroupId: Type.Optional(
                        Type.Intersect([
                          PlacementGroupIdSchema,
                          Type.Any({
                            description:
                              'The Group Id of a placement group. You must specify the Placement Group <b>Group Id</b> to launch an instance in a shared placement group.',
                          }),
                        ]),
                      ),
                    },
                    { description: 'Describes the placement of an instance.' },
                  ),
                  Type.Any({ description: 'The placement for the instance.' }),
                ]),
              ),
              RamDiskId: Type.Optional(
                Type.Intersect([
                  RamdiskIdSchema,
                  Type.Any({
                    description:
                      '<p>The ID of the RAM disk.</p> <important> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html">User provided kernels</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
                  }),
                ]),
              ),
              DisableApiTermination: Type.Optional(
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
                      'If you set this parameter to <code>true</code>, you can\'t terminate the instance using the Amazon EC2 console, CLI, or API; otherwise, you can. To change this attribute after launch, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyInstanceAttribute.html">ModifyInstanceAttribute</a>. Alternatively, if you set <code>InstanceInitiatedShutdownBehavior</code> to <code>terminate</code>, you can terminate the instance by running the shutdown command from the instance.',
                  }),
                ]),
              ),
              InstanceInitiatedShutdownBehavior: Type.Optional(
                Type.Intersect([
                  ShutdownBehaviorSchema,
                  Type.Any({
                    description:
                      '<p>Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).</p> <p>Default: <code>stop</code> </p>',
                  }),
                ]),
              ),
              UserData: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      '<p>The user data to make available to the instance. You must provide base64-encoded text. User data is limited to 16 KB. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html">Run commands on your Linux instance at launch</a> (Linux) or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instancedata-add-user-data.html">Work with instance user data</a> (Windows) in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you are creating the launch template for use with Batch, the user data must be provided in the <a href="https://cloudinit.readthedocs.io/en/latest/topics/format.html#mime-multi-part-archive"> MIME multi-part archive format</a>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/launch-templates.html">Amazon EC2 user data in launch templates</a> in the <i>Batch User Guide</i>.</p>',
                  }),
                ]),
              ),
              TagSpecifications: Type.Optional(
                Type.Intersect([
                  LaunchTemplateTagSpecificationRequestListSchema,
                  Type.Any({
                    description:
                      '<p>The tags to apply to the resources that are created during instance launch.</p> <p>You can specify tags for the following resources only:</p> <ul> <li> <p>Instances</p> </li> <li> <p>Volumes</p> </li> <li> <p>Elastic graphics</p> </li> <li> <p>Spot Instance requests</p> </li> <li> <p>Network interfaces</p> </li> </ul> <p>To tag a resource after it has been created, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html">CreateTags</a>.</p> <note> <p>To tag the launch template itself, you must use the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">TagSpecification</a> parameter.</p> </note>',
                  }),
                ]),
              ),
              ElasticGpuSpecifications: Type.Optional(
                Type.Intersect([
                  ElasticGpuSpecificationListSchema,
                  Type.Any({ description: 'An elastic GPU to associate with the instance.' }),
                ]),
              ),
              ElasticInferenceAccelerators: Type.Optional(
                Type.Intersect([
                  Type.Array(
                    Type.Intersect([
                      Type.Object(
                        {
                          Type: Type.Intersect([
                            StringSchema,
                            Type.Any({
                              description:
                                ' The type of elastic inference accelerator. The possible values are eia1.medium, eia1.large, and eia1.xlarge. ',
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
                  Type.Any({
                    description: ' The elastic inference accelerator for the instance. ',
                  }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  SecurityGroupIdStringListSchema,
                  Type.Any({
                    description:
                      'One or more security group IDs. You can create a security group using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateSecurityGroup.html">CreateSecurityGroup</a>. You cannot specify both a security group ID and security name in the same request.',
                  }),
                ]),
              ),
              SecurityGroups: Type.Optional(
                Type.Intersect([
                  SecurityGroupStringListSchema,
                  Type.Any({
                    description:
                      'One or more security group names. For a nondefault VPC, you must use security group IDs instead. You cannot specify both a security group ID and security name in the same request.',
                  }),
                ]),
              ),
              InstanceMarketOptions: Type.Optional(
                Type.Intersect([
                  Type.Object(
                    {
                      MarketType: Type.Optional(
                        Type.Intersect([
                          MarketTypeSchema,
                          Type.Any({ description: 'The market type.' }),
                        ]),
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
                                      "<p>The maximum hourly price you're willing to pay for the Spot Instances. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>",
                                  }),
                                ]),
                              ),
                              SpotInstanceType: Type.Optional(
                                Type.Intersect([
                                  SpotInstanceTypeSchema,
                                  Type.Any({ description: 'The Spot Instance request type.' }),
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
                                      '<p>The end date of the request, in UTC format (<i>YYYY-MM-DD</i>T<i>HH:MM:SS</i>Z). Supported only for persistent requests.</p> <ul> <li> <p>For a persistent request, the request remains active until the <code>ValidUntil</code> date and time is reached. Otherwise, the request remains active until you cancel it.</p> </li> <li> <p>For a one-time request, <code>ValidUntil</code> is not supported. The request remains active until all instances launch or you cancel the request.</p> </li> </ul> <p>Default: 7 days from the current date</p>',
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
                    { description: 'The market (purchasing) option for the instances.' },
                  ),
                  Type.Any({ description: 'The market (purchasing) option for the instances.' }),
                ]),
              ),
              CreditSpecification: Type.Optional(
                Type.Intersect([
                  CreditSpecificationRequestSchema,
                  Type.Any({
                    description:
                      'The credit option for CPU usage of the instance. Valid only for T instances.',
                  }),
                ]),
              ),
              CpuOptions: Type.Optional(
                Type.Intersect([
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
                  Type.Any({
                    description:
                      'The CPU options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html">Optimizing CPU Options</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
                ]),
              ),
              CapacityReservationSpecification: Type.Optional(
                Type.Intersect([
                  LaunchTemplateCapacityReservationSpecificationRequestSchema,
                  Type.Any({
                    description:
                      "The Capacity Reservation targeting option. If you do not specify this parameter, the instance's Capacity Reservation preference defaults to <code>open</code>, which enables it to run in any open Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).",
                  }),
                ]),
              ),
              LicenseSpecifications: Type.Optional(
                Type.Intersect([
                  LaunchTemplateLicenseSpecificationListRequestSchema,
                  Type.Any({ description: 'The license configurations.' }),
                ]),
              ),
              HibernationOptions: Type.Optional(
                Type.Intersect([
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
                              '<p>If you set this parameter to <code>true</code>, the instance is enabled for hibernation.</p> <p>Default: <code>false</code> </p>',
                          }),
                        ]),
                      ),
                    },
                    {
                      description:
                        'Indicates whether the instance is configured for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html">hibernation prerequisites</a>.',
                    },
                  ),
                  Type.Any({
                    description:
                      'Indicates whether an instance is enabled for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html">hibernation prerequisites</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate your instance</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
                ]),
              ),
              MetadataOptions: Type.Optional(
                Type.Intersect([
                  Type.Object(
                    {
                      HttpTokens: Type.Optional(
                        Type.Intersect([
                          LaunchTemplateHttpTokensStateSchema,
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
                              '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: <code>1</code> </p> <p>Possible values: Integers from 1 to 64</p>',
                          }),
                        ]),
                      ),
                      HttpEndpoint: Type.Optional(
                        Type.Intersect([
                          LaunchTemplateInstanceMetadataEndpointStateSchema,
                          Type.Any({
                            description:
                              '<p>Enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
                          }),
                        ]),
                      ),
                      HttpProtocolIpv6: Type.Optional(
                        Type.Intersect([
                          LaunchTemplateInstanceMetadataProtocolIpv6Schema,
                          Type.Any({
                            description:
                              '<p>Enables or disables the IPv6 endpoint for the instance metadata service.</p> <p>Default: <code>disabled</code> </p>',
                          }),
                        ]),
                      ),
                      InstanceMetadataTags: Type.Optional(
                        Type.Intersect([
                          LaunchTemplateInstanceMetadataTagsStateSchema,
                          Type.Any({
                            description:
                              '<p>Set to <code>enabled</code> to allow access to instance tags from the instance metadata. Set to <code>disabled</code> to turn off access to instance tags from the instance metadata. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#work-with-tags-in-IMDS">Work with instance tags using the instance metadata</a>.</p> <p>Default: <code>disabled</code> </p>',
                          }),
                        ]),
                      ),
                    },
                    {
                      description:
                        'The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                    },
                  ),
                  Type.Any({
                    description:
                      'The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
                ]),
              ),
              EnclaveOptions: Type.Optional(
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
                          Type.Any({
                            description:
                              'To enable the instance for Amazon Web Services Nitro Enclaves, set this parameter to <code>true</code>.',
                          }),
                        ]),
                      ),
                    },
                    {
                      description:
                        'Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html">What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.',
                    },
                  ),
                  Type.Any({
                    description:
                      '<p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html"> What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.</p> <p>You can\'t enable Amazon Web Services Nitro Enclaves and hibernation on the same instance.</p>',
                  }),
                ]),
              ),
              InstanceRequirements: Type.Optional(
                Type.Intersect([
                  Type.Object(
                    {
                      VCpuCount: Type.Intersect([
                        Type.Object(
                          {
                            Min: Type.Intersect([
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
                                  'The minimum number of vCPUs. To specify no minimum limit, specify <code>0</code>.',
                              }),
                            ]),
                            Max: Type.Optional(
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
                                    'The maximum number of vCPUs. To specify no maximum limit, omit this parameter.',
                                }),
                              ]),
                            ),
                          },
                          { description: 'The minimum and maximum number of vCPUs.' },
                        ),
                        Type.Any({ description: 'The minimum and maximum number of vCPUs.' }),
                      ]),
                      MemoryMiB: Type.Intersect([
                        Type.Object(
                          {
                            Min: Type.Intersect([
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
                                  'The minimum amount of memory, in MiB. To specify no minimum limit, specify <code>0</code>.',
                              }),
                            ]),
                            Max: Type.Optional(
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
                                    'The maximum amount of memory, in MiB. To specify no maximum limit, omit this parameter.',
                                }),
                              ]),
                            ),
                          },
                          { description: 'The minimum and maximum amount of memory, in MiB.' },
                        ),
                        Type.Any({
                          description: 'The minimum and maximum amount of memory, in MiB.',
                        }),
                      ]),
                      CpuManufacturers: Type.Optional(
                        Type.Intersect([
                          CpuManufacturerSetSchema,
                          Type.Any({
                            description:
                              "<p>The CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU manufacturer with the CPU architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template.</p> </note> <p>Default: Any manufacturer</p>",
                          }),
                        ]),
                      ),
                      MemoryGiBPerVCpu: Type.Optional(
                        Type.Intersect([
                          Type.Object(
                            {
                              Min: Type.Optional(
                                Type.Intersect([
                                  Codec(
                                    Type.Refine(
                                      Type.String({
                                        pattern:
                                          '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      }),
                                      (value) => Number.isFinite(Number(value)),
                                      () => 'must be a finite number',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  Type.Any({
                                    description:
                                      'The minimum amount of memory per vCPU, in GiB. To specify no minimum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                              Max: Type.Optional(
                                Type.Intersect([
                                  Codec(
                                    Type.Refine(
                                      Type.String({
                                        pattern:
                                          '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      }),
                                      (value) => Number.isFinite(Number(value)),
                                      () => 'must be a finite number',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  Type.Any({
                                    description:
                                      'The maximum amount of memory per vCPU, in GiB. To specify no maximum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                            },
                            {
                              description:
                                'The minimum and maximum amount of memory per vCPU, in GiB.',
                            },
                          ),
                          Type.Any({
                            description:
                              '<p>The minimum and maximum amount of memory per vCPU, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                        ]),
                      ),
                      ExcludedInstanceTypes: Type.Optional(
                        Type.Intersect([
                          ExcludedInstanceTypeSetSchema,
                          Type.Any({
                            description:
                              "<p>The instance types to exclude.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                          }),
                        ]),
                      ),
                      InstanceGenerations: Type.Optional(
                        Type.Intersect([
                          InstanceGenerationSetSchema,
                          Type.Any({
                            description:
                              '<p>Indicates whether current or previous generation instance types are included. The current generation instance types are recommended for use. Current generation instance types are typically the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>For current generation instance types, specify <code>current</code>.</p> <p>For previous generation instance types, specify <code>previous</code>.</p> <p>Default: Current and previous generation instance types</p>',
                          }),
                        ]),
                      ),
                      SpotMaxPricePercentageOverLowestPrice: Type.Optional(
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
                              '<p>The price protection threshold for Spot Instance. This is the maximum you’ll pay for an Spot Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>100</code> </p>',
                          }),
                        ]),
                      ),
                      OnDemandMaxPricePercentageOverLowestPrice: Type.Optional(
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
                              '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>20</code> </p>',
                          }),
                        ]),
                      ),
                      BareMetal: Type.Optional(
                        Type.Intersect([
                          BareMetalSchema,
                          Type.Any({
                            description:
                              '<p>Indicates whether bare metal instance types must be included, excluded, or required.</p> <ul> <li> <p>To include bare metal instance types, specify <code>included</code>.</p> </li> <li> <p>To require only bare metal instance types, specify <code>required</code>.</p> </li> <li> <p>To exclude bare metal instance types, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>excluded</code> </p>',
                          }),
                        ]),
                      ),
                      BurstablePerformance: Type.Optional(
                        Type.Intersect([
                          BurstablePerformanceSchema,
                          Type.Any({
                            description:
                              '<p>Indicates whether burstable performance T instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a>.</p> <ul> <li> <p>To include burstable performance instance types, specify <code>included</code>.</p> </li> <li> <p>To require only burstable performance instance types, specify <code>required</code>.</p> </li> <li> <p>To exclude burstable performance instance types, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>excluded</code> </p>',
                          }),
                        ]),
                      ),
                      RequireHibernateSupport: Type.Optional(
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
                              '<p>Indicates whether instance types must support hibernation for On-Demand Instances.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a>.</p> <p>Default: <code>false</code> </p>',
                          }),
                        ]),
                      ),
                      NetworkInterfaceCount: Type.Optional(
                        Type.Intersect([
                          Type.Object(
                            {
                              Min: Type.Optional(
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
                                      'The minimum number of network interfaces. To specify no minimum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                              Max: Type.Optional(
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
                                      'The maximum number of network interfaces. To specify no maximum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                            },
                            {
                              description: 'The minimum and maximum number of network interfaces.',
                            },
                          ),
                          Type.Any({
                            description:
                              '<p>The minimum and maximum number of network interfaces.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                        ]),
                      ),
                      LocalStorage: Type.Optional(
                        Type.Intersect([
                          LocalStorageSchema,
                          Type.Any({
                            description:
                              '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p>To include instance types with instance store volumes, specify <code>included</code>.</p> </li> <li> <p>To require only instance types with instance store volumes, specify <code>required</code>.</p> </li> <li> <p>To exclude instance types with instance store volumes, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>included</code> </p>',
                          }),
                        ]),
                      ),
                      LocalStorageTypes: Type.Optional(
                        Type.Intersect([
                          LocalStorageTypeSetSchema,
                          Type.Any({
                            description:
                              '<p>The type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: <code>hdd</code> and <code>ssd</code> </p>',
                          }),
                        ]),
                      ),
                      TotalLocalStorageGB: Type.Optional(
                        Type.Intersect([
                          Type.Object(
                            {
                              Min: Type.Optional(
                                Type.Intersect([
                                  Codec(
                                    Type.Refine(
                                      Type.String({
                                        pattern:
                                          '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      }),
                                      (value) => Number.isFinite(Number(value)),
                                      () => 'must be a finite number',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  Type.Any({
                                    description:
                                      'The minimum amount of total local storage, in GB. To specify no minimum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                              Max: Type.Optional(
                                Type.Intersect([
                                  Codec(
                                    Type.Refine(
                                      Type.String({
                                        pattern:
                                          '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      }),
                                      (value) => Number.isFinite(Number(value)),
                                      () => 'must be a finite number',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  Type.Any({
                                    description:
                                      'The maximum amount of total local storage, in GB. To specify no maximum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                            },
                            {
                              description:
                                'The minimum and maximum amount of total local storage, in GB.',
                            },
                          ),
                          Type.Any({
                            description:
                              '<p>The minimum and maximum amount of total local storage, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                        ]),
                      ),
                      BaselineEbsBandwidthMbps: Type.Optional(
                        Type.Intersect([
                          Type.Object(
                            {
                              Min: Type.Optional(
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
                                      'The minimum baseline bandwidth, in Mbps. To specify no minimum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                              Max: Type.Optional(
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
                                      'The maximum baseline bandwidth, in Mbps. To specify no maximum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                            },
                            {
                              description:
                                'The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.',
                            },
                          ),
                          Type.Any({
                            description:
                              '<p>The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                        ]),
                      ),
                      AcceleratorTypes: Type.Optional(
                        Type.Intersect([
                          AcceleratorTypeSetSchema,
                          Type.Any({
                            description:
                              '<p>The accelerator types that must be on the instance type.</p> <ul> <li> <p>To include instance types with GPU hardware, specify <code>gpu</code>.</p> </li> <li> <p>To include instance types with FPGA hardware, specify <code>fpga</code>.</p> </li> <li> <p>To include instance types with inference hardware, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                          }),
                        ]),
                      ),
                      AcceleratorCount: Type.Optional(
                        Type.Intersect([
                          Type.Object(
                            {
                              Min: Type.Optional(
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
                                      'The minimum number of accelerators. To specify no minimum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                              Max: Type.Optional(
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
                                      'The maximum number of accelerators. To specify no maximum limit, omit this parameter. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
                                  }),
                                ]),
                              ),
                            },
                            {
                              description:
                                'The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
                            },
                          ),
                          Type.Any({
                            description:
                              '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                        ]),
                      ),
                      AcceleratorManufacturers: Type.Optional(
                        Type.Intersect([
                          AcceleratorManufacturerSetSchema,
                          Type.Any({
                            description:
                              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                          }),
                        ]),
                      ),
                      AcceleratorNames: Type.Optional(
                        Type.Intersect([
                          AcceleratorNameSetSchema,
                          Type.Any({
                            description:
                              '<p>The accelerators that must be on the instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code> vu9p</code>.</p> </li> <li> <p>For instance types with Amazon Web Services Inferentia chips, specify <code>inferentia</code>.</p> </li> <li> <p>For instance types with NVIDIA GRID K520 GPUs, specify <code>k520</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                          }),
                        ]),
                      ),
                      AcceleratorTotalMemoryMiB: Type.Optional(
                        Type.Intersect([
                          Type.Object(
                            {
                              Min: Type.Optional(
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
                                      'The minimum amount of accelerator memory, in MiB. To specify no minimum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                              Max: Type.Optional(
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
                                      'The maximum amount of accelerator memory, in MiB. To specify no maximum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                            },
                            {
                              description:
                                'The minimum and maximum amount of total accelerator memory, in MiB.',
                            },
                          ),
                          Type.Any({
                            description:
                              '<p>The minimum and maximum amount of total accelerator memory, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                        ]),
                      ),
                      NetworkBandwidthGbps: Type.Optional(
                        Type.Intersect([
                          Type.Object(
                            {
                              Min: Type.Optional(
                                Type.Intersect([
                                  Codec(
                                    Type.Refine(
                                      Type.String({
                                        pattern:
                                          '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      }),
                                      (value) => Number.isFinite(Number(value)),
                                      () => 'must be a finite number',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  Type.Any({
                                    description:
                                      'The minimum amount of network bandwidth, in Gbps. To specify no minimum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                              Max: Type.Optional(
                                Type.Intersect([
                                  Codec(
                                    Type.Refine(
                                      Type.String({
                                        pattern:
                                          '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      }),
                                      (value) => Number.isFinite(Number(value)),
                                      () => 'must be a finite number',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  Type.Any({
                                    description:
                                      'The maximum amount of network bandwidth, in Gbps. To specify no maximum limit, omit this parameter.',
                                  }),
                                ]),
                              ),
                            },
                            {
                              description:
                                '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
                            },
                          ),
                          Type.Any({
                            description:
                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                        ]),
                      ),
                      AllowedInstanceTypes: Type.Optional(
                        Type.Intersect([
                          AllowedInstanceTypeSetSchema,
                          Type.Any({
                            description:
                              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                          }),
                        ]),
                      ),
                    },
                    {
                      description:
                        '<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>',
                    },
                  ),
                  Type.Any({
                    description:
                      "<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p>",
                  }),
                ]),
              ),
              PrivateDnsNameOptions: Type.Optional(
                Type.Intersect([
                  Type.Object(
                    {
                      HostnameType: Type.Optional(
                        Type.Intersect([
                          HostnameTypeSchema,
                          Type.Any({
                            description:
                              'The type of hostname for Amazon EC2 instances. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address. For IPv6 native subnets, an instance DNS name must be based on the instance ID. For dual-stack subnets, you can specify whether DNS names use the instance IPv4 address or the instance ID.',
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
                  Type.Any({
                    description:
                      'The options for the instance hostname. The default values are inherited from the subnet.',
                  }),
                ]),
              ),
              MaintenanceOptions: Type.Optional(
                Type.Intersect([
                  LaunchTemplateInstanceMaintenanceOptionsRequestSchema,
                  Type.Any({ description: 'The maintenance options for the instance.' }),
                ]),
              ),
              DisableApiStop: Type.Optional(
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
                      'Indicates whether to enable the instance for stop protection. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Stop_Start.html#Using_StopProtection">Stop protection</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>The information to include in the launch template.</p> <note> <p>You must specify at least one parameter for the launch template data.</p> </note>',
            },
          ),
          ResolveAlias: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Action: Type.Literal('CreateLaunchTemplateVersion'),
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
    '/#Action=CreateLaunchTemplateVersion',
    describeRoute({
      operationId: 'POST_CreateLaunchTemplateVersion',
      description:
        '<p>Creates a new version of a launch template. You can specify an existing version of launch template from which to base the new version.</p> <p>Launch template versions are numbered in the order in which they are created. You cannot specify, change, or replace the numbering of launch template versions.</p> <p>Launch templates are immutable; after you create a launch template, you can\'t modify it. Instead, you can create a new version of the launch template that includes any changes you require.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#manage-launch-template-versions">Modify a launch template (manage launch template versions)</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateLaunchTemplateVersionResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateLaunchTemplateVersion'),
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
