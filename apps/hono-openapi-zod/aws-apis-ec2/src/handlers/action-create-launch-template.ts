import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  CreateLaunchTemplateResultSchema,
  KernelIdSchema,
  LaunchTemplateIamInstanceProfileSpecificationRequestSchema,
  ImageIdSchema,
  InstanceTypeSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  ShutdownBehaviorSchema,
  CreditSpecificationRequestSchema,
  LaunchTemplateCapacityReservationSpecificationRequestSchema,
  LaunchTemplateInstanceMaintenanceOptionsRequestSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
  TagSchema,
  NetworkInterfaceIdSchema,
  DedicatedHostIdSchema,
  PlacementGroupNameSchema,
  PlacementGroupIdSchema,
  DateTimeSchema,
  SecurityGroupNameSchema,
  SnapshotIdSchema,
  BareMetalSchema,
  BurstablePerformanceSchema,
  LocalStorageSchema,
  InstanceInterruptionBehaviorSchema,
  TenancySchema,
  ElasticGpuSpecificationSchema,
  MarketTypeSchema,
  HostnameTypeSchema,
  AcceleratorManufacturerSchema,
  AcceleratorNameSchema,
  AcceleratorTypeSchema,
  AllowedInstanceTypeSchema,
  KmsKeyIdSchema,
  CpuManufacturerSchema,
  VolumeTypeSchema,
  ExcludedInstanceTypeSchema,
  InstanceGenerationSchema,
  InstanceIpv6AddressRequestSchema,
  LaunchTemplateHttpTokensStateSchema,
  LaunchTemplateInstanceMetadataEndpointStateSchema,
  LaunchTemplateInstanceMetadataProtocolIpv6Schema,
  LaunchTemplateInstanceMetadataTagsStateSchema,
  LaunchTemplateLicenseConfigurationRequestSchema,
  SpotInstanceTypeSchema,
  ResourceTypeSchema,
  LocalStorageTypeSchema,
} from '../components'

export const actionCreateLaunchTemplateHandler = new Hono()
  .get(
    '/#Action=CreateLaunchTemplate',
    describeRoute({
      operationId: 'GET_CreateLaunchTemplate',
      description:
        '<p>Creates a launch template.</p> <p>A launch template contains the parameters to launch an instance. When you launch an instance using <a>RunInstances</a>, you can specify a launch template instead of providing the launch parameters in the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">Launch an instance from a launch template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you want to clone an existing launch template as the basis for creating a new launch template, you can use the Amazon EC2 console. The API, SDKs, and CLI do not support cloning a template. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#create-launch-template-from-existing-launch-template">Create a launch template from an existing launch template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLaunchTemplateResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string().exactOptional(),
        LaunchTemplateName: z
          .string()
          .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .min(3)
          .max(128),
        VersionDescription: z.string().min(0).max(255).exactOptional(),
        LaunchTemplateData: z
          .object({
            KernelId: z
              .intersection(
                KernelIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ID of the kernel.</p> <important> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html">User provided kernels</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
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
                      "Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal Amazon EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.",
                  }),
              )
              .exactOptional(),
            IamInstanceProfile: z
              .intersection(
                LaunchTemplateIamInstanceProfileSpecificationRequestSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name or Amazon Resource Name (ARN) of an IAM instance profile.',
                  }),
              )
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
                                  description: 'The device name (for example, /dev/sdh or xvdh).',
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
                                    'The virtual device name (ephemeralN). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for ephemeral0 and ephemeral1. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.',
                                }),
                            )
                            .exactOptional(),
                          Ebs: z
                            .intersection(
                              z
                                .object({
                                  Encrypted: z
                                    .intersection(
                                      z.stringbool(),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            "Indicates whether the EBS volume is encrypted. Encrypted volumes can only be attached to instances that support Amazon EBS encryption. If you are creating a volume from a snapshot, you can't specify an encryption value.",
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
                                            'Indicates whether the EBS volume is deleted on instance termination.',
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
                                            '<p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.</p> <p>The following are the supported values for each volume type:</p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> <li> <p> <code>io2</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> and <code>io2</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS.</p> <p>This parameter is supported for <code>io1</code>, <code>io2</code>, and <code>gp3</code> volumes only. This parameter is not supported for <code>gp2</code>, <code>st1</code>, <code>sc1</code>, or <code>standard</code> volumes.</p>',
                                        }),
                                    )
                                    .exactOptional(),
                                  KmsKeyId: z
                                    .intersection(
                                      KmsKeyIdSchema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The ARN of the symmetric Key Management Service (KMS) CMK used for encryption.',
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
                                            '<p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. The following are the supported volumes sizes for each volume type:</p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code> and <code>io2</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul>',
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
                                            'The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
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
                                            '<p>The throughput to provision for a <code>gp3</code> volume, with a maximum of 1,000 MiB/s.</p> <p>Valid Range: Minimum value of 125. Maximum value of 1000.</p>',
                                        }),
                                    )
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'The parameters for a block device for an EBS volume.',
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
                                    'To omit the device from the block device mapping, specify an empty string.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: 'Describes a block device mapping.' }),
                      z.any(),
                    ),
                  ),
                ),
                z.any().meta({ description: 'The block device mapping.' }),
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
                          AssociateCarrierIpAddress: z
                            .intersection(
                              z.stringbool(),
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>Associates a Carrier IP address with eth0 for a new network interface.</p> <p>Use this option when you launch an instance in a Wavelength Zone and want to associate a Carrier IP address with the network interface. For more information about Carrier IP addresses, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#provider-owned-ip">Carrier IP addresses</a> in the <i>Wavelength Developer Guide</i>.</p>',
                                }),
                            )
                            .exactOptional(),
                          AssociatePublicIpAddress: z
                            .intersection(
                              z.stringbool(),
                              z
                                .any()
                                .meta({
                                  description:
                                    'Associates a public IPv4 address with eth0 for a new network interface.',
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
                                    'Indicates whether the network interface is deleted when the instance is terminated.',
                                }),
                            )
                            .exactOptional(),
                          Description: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({ description: 'A description for the network interface.' }),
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
                                    'The device index for the network interface attachment.',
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
                                .meta({ description: 'The IDs of one or more security groups.' }),
                            )
                            .exactOptional(),
                          InterfaceType: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>The type of network interface. To create an Elastic Fabric Adapter (EFA), specify <code>efa</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html">Elastic Fabric Adapter</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you are not creating an EFA, specify <code>interface</code> or omit this parameter.</p> <p>Valid values: <code>interface</code> | <code>efa</code> </p>',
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
                                    "The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. You can't use this option if specifying specific IPv6 addresses.",
                                }),
                            )
                            .exactOptional(),
                          Ipv6Addresses: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.intersection(InstanceIpv6AddressRequestSchema, z.any())),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    "One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You can't use this option if you're specifying a number of IPv6 addresses.",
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
                                    'The primary private IPv4 address of the network interface.',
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
                              z.any().meta({ description: 'One or more private IPv4 addresses.' }),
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
                                    'The number of secondary private IPv4 addresses to assign to a network interface.',
                                }),
                            )
                            .exactOptional(),
                          SubnetId: z
                            .intersection(
                              SubnetIdSchema,
                              z
                                .any()
                                .meta({
                                  description: 'The ID of the subnet for the network interface.',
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
                                    'The index of the network card. Some instance types support multiple network cards. The primary network interface must be assigned to network card index 0. The default is network card index 0.',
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
                                    'One or more IPv4 prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv4PrefixCount</code> option.',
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
                                    'The number of IPv4 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv4Prefix</code> option.',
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
                                    'One or more IPv6 prefixes to be assigned to the network interface. You cannot use this option if you use the <code>Ipv6PrefixCount</code> option.',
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
                                    'The number of IPv6 prefixes to be automatically assigned to the network interface. You cannot use this option if you use the <code>Ipv6Prefix</code> option.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: 'The parameters for a network interface.' }),
                      z.any(),
                    ),
                  ),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'One or more network interfaces. If you specify a network interface, you must specify any security groups and subnets as part of the network interface.',
                  }),
              )
              .exactOptional(),
            ImageId: z
              .intersection(
                ImageIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ID of the AMI. Alternatively, you can specify a Systems Manager parameter, which will resolve to an AMI ID on launch.</p> <p>Valid formats:</p> <ul> <li> <p> <code>ami-17characters00000</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name:version-number</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name:label</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html#using-systems-manager-parameter-to-find-AMI">Use a Systems Manager parameter to find an AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            InstanceType: z
              .intersection(
                InstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you specify <code>InstanceType</code>, you can\'t specify <code>InstanceRequirements</code>.</p>',
                  }),
              )
              .exactOptional(),
            KeyName: z
              .intersection(
                KeyPairNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The name of the key pair. You can create a key pair using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateKeyPair.html">CreateKeyPair</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportKeyPair.html">ImportKeyPair</a>.</p> <important> <p>If you do not specify a key pair, you can\'t connect to the instance unless you choose an AMI that is configured to allow users another way to log in.</p> </important>',
                  }),
              )
              .exactOptional(),
            Monitoring: z
              .intersection(
                z
                  .object({
                    Enabled: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              'Specify <code>true</code> to enable detailed monitoring. Otherwise, basic monitoring is enabled.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes the monitoring for the instance.' }),
                z.any().meta({ description: 'The monitoring for the instance.' }),
              )
              .exactOptional(),
            Placement: z
              .intersection(
                z
                  .object({
                    AvailabilityZone: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The Availability Zone for the instance.' }),
                      )
                      .exactOptional(),
                    Affinity: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The affinity setting for an instance on a Dedicated Host.',
                          }),
                      )
                      .exactOptional(),
                    GroupName: z
                      .intersection(
                        PlacementGroupNameSchema,
                        z
                          .any()
                          .meta({
                            description: 'The name of the placement group for the instance.',
                          }),
                      )
                      .exactOptional(),
                    HostId: z
                      .intersection(
                        DedicatedHostIdSchema,
                        z
                          .any()
                          .meta({ description: 'The ID of the Dedicated Host for the instance.' }),
                      )
                      .exactOptional(),
                    Tenancy: z
                      .intersection(
                        TenancySchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of dedicated runs on single-tenant hardware.',
                          }),
                      )
                      .exactOptional(),
                    SpreadDomain: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'Reserved for future use.' }),
                      )
                      .exactOptional(),
                    HostResourceGroupArn: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The ARN of the host resource group in which to launch the instances. If you specify a host resource group ARN, omit the <b>Tenancy</b> parameter or set it to <code>host</code>.',
                          }),
                      )
                      .exactOptional(),
                    PartitionNumber: z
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
                              'The number of the partition the instance should launch in. Valid only if the placement group strategy is set to <code>partition</code>.',
                          }),
                      )
                      .exactOptional(),
                    GroupId: z
                      .intersection(
                        PlacementGroupIdSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The Group Id of a placement group. You must specify the Placement Group <b>Group Id</b> to launch an instance in a shared placement group.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes the placement of an instance.' }),
                z.any().meta({ description: 'The placement for the instance.' }),
              )
              .exactOptional(),
            RamDiskId: z
              .intersection(
                RamdiskIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ID of the RAM disk.</p> <important> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html">User provided kernels</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
                  }),
              )
              .exactOptional(),
            DisableApiTermination: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'If you set this parameter to <code>true</code>, you can\'t terminate the instance using the Amazon EC2 console, CLI, or API; otherwise, you can. To change this attribute after launch, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyInstanceAttribute.html">ModifyInstanceAttribute</a>. Alternatively, if you set <code>InstanceInitiatedShutdownBehavior</code> to <code>terminate</code>, you can terminate the instance by running the shutdown command from the instance.',
                  }),
              )
              .exactOptional(),
            InstanceInitiatedShutdownBehavior: z
              .intersection(
                ShutdownBehaviorSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).</p> <p>Default: <code>stop</code> </p>',
                  }),
              )
              .exactOptional(),
            UserData: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The user data to make available to the instance. You must provide base64-encoded text. User data is limited to 16 KB. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html">Run commands on your Linux instance at launch</a> (Linux) or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instancedata-add-user-data.html">Work with instance user data</a> (Windows) in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you are creating the launch template for use with Batch, the user data must be provided in the <a href="https://cloudinit.readthedocs.io/en/latest/topics/format.html#mime-multi-part-archive"> MIME multi-part archive format</a>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/launch-templates.html">Amazon EC2 user data in launch templates</a> in the <i>Batch User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            TagSpecifications: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.intersection(
                      z
                        .object({
                          ResourceType: z
                            .intersection(
                              ResourceTypeSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>The type of resource to tag.</p> <p>The <code>Valid Values</code> are all the resource types that can be tagged. However, when creating a launch template, you can specify tags for the following resource types only: <code>instance</code> | <code>volume</code> | <code>elastic-gpu</code> | <code>network-interface</code> | <code>spot-instances-request</code> </p> <p>To tag a resource after it has been created, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html">CreateTags</a>.</p>',
                                }),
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
                            'The tags specification for the resources that are created during instance launch.',
                        }),
                      z.any(),
                    ),
                  ),
                ),
                z
                  .any()
                  .meta({
                    description:
                      '<p>The tags to apply to the resources that are created during instance launch.</p> <p>You can specify tags for the following resources only:</p> <ul> <li> <p>Instances</p> </li> <li> <p>Volumes</p> </li> <li> <p>Elastic graphics</p> </li> <li> <p>Spot Instance requests</p> </li> <li> <p>Network interfaces</p> </li> </ul> <p>To tag a resource after it has been created, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html">CreateTags</a>.</p> <note> <p>To tag the launch template itself, you must use the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">TagSpecification</a> parameter.</p> </note>',
                  }),
              )
              .exactOptional(),
            ElasticGpuSpecifications: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(ElasticGpuSpecificationSchema, z.any())),
                ),
                z.any().meta({ description: 'An elastic GPU to associate with the instance.' }),
              )
              .exactOptional(),
            ElasticInferenceAccelerators: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.intersection(
                      z
                        .object({
                          Type: z.intersection(
                            StringSchema,
                            z
                              .any()
                              .meta({
                                description:
                                  ' The type of elastic inference accelerator. The possible values are eia1.medium, eia1.large, and eia1.xlarge. ',
                              }),
                          ),
                          Count: z
                            .intersection(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(1),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p> The number of elastic inference accelerators to attach to the instance. </p> <p>Default: 1</p>',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: ' Describes an elastic inference accelerator. ' }),
                      z.any(),
                    ),
                  ),
                ),
                z
                  .any()
                  .meta({ description: ' The elastic inference accelerator for the instance. ' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(SecurityGroupIdSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'One or more security group IDs. You can create a security group using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateSecurityGroup.html">CreateSecurityGroup</a>. You cannot specify both a security group ID and security name in the same request.',
                  }),
              )
              .exactOptional(),
            SecurityGroups: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(SecurityGroupNameSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'One or more security group names. For a nondefault VPC, you must use security group IDs instead. You cannot specify both a security group ID and security name in the same request.',
                  }),
              )
              .exactOptional(),
            InstanceMarketOptions: z
              .intersection(
                z
                  .object({
                    MarketType: z
                      .intersection(
                        MarketTypeSchema,
                        z.any().meta({ description: 'The market type.' }),
                      )
                      .exactOptional(),
                    SpotOptions: z
                      .intersection(
                        z
                          .object({
                            MaxPrice: z
                              .intersection(
                                StringSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      "<p>The maximum hourly price you're willing to pay for the Spot Instances. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>",
                                  }),
                              )
                              .exactOptional(),
                            SpotInstanceType: z
                              .intersection(
                                SpotInstanceTypeSchema,
                                z.any().meta({ description: 'The Spot Instance request type.' }),
                              )
                              .exactOptional(),
                            BlockDurationMinutes: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                z.any().meta({ description: 'Deprecated.' }),
                              )
                              .exactOptional(),
                            ValidUntil: z
                              .intersection(
                                DateTimeSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>The end date of the request, in UTC format (<i>YYYY-MM-DD</i>T<i>HH:MM:SS</i>Z). Supported only for persistent requests.</p> <ul> <li> <p>For a persistent request, the request remains active until the <code>ValidUntil</code> date and time is reached. Otherwise, the request remains active until you cancel it.</p> </li> <li> <p>For a one-time request, <code>ValidUntil</code> is not supported. The request remains active until all instances launch or you cancel the request.</p> </li> </ul> <p>Default: 7 days from the current date</p>',
                                  }),
                              )
                              .exactOptional(),
                            InstanceInterruptionBehavior: z
                              .intersection(
                                InstanceInterruptionBehaviorSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'The behavior when a Spot Instance is interrupted. The default is <code>terminate</code>.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'The options for Spot Instances.' }),
                        z.any().meta({ description: 'The options for Spot Instances.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'The market (purchasing) option for the instances.' }),
                z.any().meta({ description: 'The market (purchasing) option for the instances.' }),
              )
              .exactOptional(),
            CreditSpecification: z
              .intersection(
                CreditSpecificationRequestSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The credit option for CPU usage of the instance. Valid only for T instances.',
                  }),
              )
              .exactOptional(),
            CpuOptions: z
              .intersection(
                z
                  .object({
                    CoreCount: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        z.any().meta({ description: 'The number of CPU cores for the instance.' }),
                      )
                      .exactOptional(),
                    ThreadsPerCore: z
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
                              'The number of threads per CPU core. To disable multithreading for the instance, specify a value of <code>1</code>. Otherwise, specify the default value of <code>2</code>.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The CPU options for the instance. Both the core count and threads per core must be specified in the request.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'The CPU options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html">Optimizing CPU Options</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
              )
              .exactOptional(),
            CapacityReservationSpecification: z
              .intersection(
                LaunchTemplateCapacityReservationSpecificationRequestSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The Capacity Reservation targeting option. If you do not specify this parameter, the instance's Capacity Reservation preference defaults to <code>open</code>, which enables it to run in any open Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).",
                  }),
              )
              .exactOptional(),
            LicenseSpecifications: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(LaunchTemplateLicenseConfigurationRequestSchema, z.any())),
                ),
                z.any().meta({ description: 'The license configurations.' }),
              )
              .exactOptional(),
            HibernationOptions: z
              .intersection(
                z
                  .object({
                    Configured: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>If you set this parameter to <code>true</code>, the instance is enabled for hibernation.</p> <p>Default: <code>false</code> </p>',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Indicates whether the instance is configured for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html">hibernation prerequisites</a>.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether an instance is enabled for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html">hibernation prerequisites</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate your instance</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
              )
              .exactOptional(),
            MetadataOptions: z
              .intersection(
                z
                  .object({
                    HttpTokens: z
                      .intersection(
                        LaunchTemplateHttpTokensStateSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>IMDSv2 uses token-backed sessions. Set the use of HTTP tokens to <code>optional</code> (in other words, set the use of IMDSv2 to <code>optional</code>) or <code>required</code> (in other words, set the use of IMDSv2 to <code>required</code>).</p> <ul> <li> <p> <code>optional</code> - When IMDSv2 is optional, you can choose to retrieve instance metadata with or without a session token in your request. If you retrieve the IAM role credentials without a token, the IMDSv1 role credentials are returned. If you retrieve the IAM role credentials using a valid session token, the IMDSv2 role credentials are returned.</p> </li> <li> <p> <code>required</code> - When IMDSv2 is required, you must send a session token with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns IMDSv2 credentials; IMDSv1 credentials are not available.</p> </li> </ul> <p>Default: <code>optional</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    HttpPutResponseHopLimit: z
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
                              '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: <code>1</code> </p> <p>Possible values: Integers from 1 to 64</p>',
                          }),
                      )
                      .exactOptional(),
                    HttpEndpoint: z
                      .intersection(
                        LaunchTemplateInstanceMetadataEndpointStateSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
                          }),
                      )
                      .exactOptional(),
                    HttpProtocolIpv6: z
                      .intersection(
                        LaunchTemplateInstanceMetadataProtocolIpv6Schema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Enables or disables the IPv6 endpoint for the instance metadata service.</p> <p>Default: <code>disabled</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    InstanceMetadataTags: z
                      .intersection(
                        LaunchTemplateInstanceMetadataTagsStateSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Set to <code>enabled</code> to allow access to instance tags from the instance metadata. Set to <code>disabled</code> to turn off access to instance tags from the instance metadata. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#work-with-tags-in-IMDS">Work with instance tags using the instance metadata</a>.</p> <p>Default: <code>disabled</code> </p>',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
              )
              .exactOptional(),
            EnclaveOptions: z
              .intersection(
                z
                  .object({
                    Enabled: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              'To enable the instance for Amazon Web Services Nitro Enclaves, set this parameter to <code>true</code>.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html">What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html"> What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.</p> <p>You can\'t enable Amazon Web Services Nitro Enclaves and hibernation on the same instance.</p>',
                  }),
              )
              .exactOptional(),
            InstanceRequirements: z
              .intersection(
                z
                  .object({
                    VCpuCount: z.intersection(
                      z
                        .object({
                          Min: z.intersection(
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
                                  'The minimum number of vCPUs. To specify no minimum limit, specify <code>0</code>.',
                              }),
                          ),
                          Max: z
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
                                    'The maximum number of vCPUs. To specify no maximum limit, omit this parameter.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: 'The minimum and maximum number of vCPUs.' }),
                      z.any().meta({ description: 'The minimum and maximum number of vCPUs.' }),
                    ),
                    MemoryMiB: z.intersection(
                      z
                        .object({
                          Min: z.intersection(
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
                                  'The minimum amount of memory, in MiB. To specify no minimum limit, specify <code>0</code>.',
                              }),
                          ),
                          Max: z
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
                                    'The maximum amount of memory, in MiB. To specify no maximum limit, omit this parameter.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: 'The minimum and maximum amount of memory, in MiB.' }),
                      z
                        .any()
                        .meta({ description: 'The minimum and maximum amount of memory, in MiB.' }),
                    ),
                    CpuManufacturers: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(CpuManufacturerSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              "<p>The CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU manufacturer with the CPU architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template.</p> </note> <p>Default: Any manufacturer</p>",
                          }),
                      )
                      .exactOptional(),
                    MemoryGiBPerVCpu: z
                      .intersection(
                        z
                          .object({
                            Min: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'The minimum amount of memory per vCPU, in GiB. To specify no minimum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                            Max: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'The maximum amount of memory per vCPU, in GiB. To specify no maximum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The minimum and maximum amount of memory per vCPU, in GiB.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The minimum and maximum amount of memory per vCPU, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                      )
                      .exactOptional(),
                    ExcludedInstanceTypes: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(z.intersection(ExcludedInstanceTypeSchema, z.any()))
                            .min(0)
                            .max(400),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              "<p>The instance types to exclude.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                          }),
                      )
                      .exactOptional(),
                    InstanceGenerations: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(InstanceGenerationSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Indicates whether current or previous generation instance types are included. The current generation instance types are recommended for use. Current generation instance types are typically the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>For current generation instance types, specify <code>current</code>.</p> <p>For previous generation instance types, specify <code>previous</code>.</p> <p>Default: Current and previous generation instance types</p>',
                          }),
                      )
                      .exactOptional(),
                    SpotMaxPricePercentageOverLowestPrice: z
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
                              '<p>The price protection threshold for Spot Instance. This is the maximum you’ll pay for an Spot Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>100</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    OnDemandMaxPricePercentageOverLowestPrice: z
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
                              '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>20</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    BareMetal: z
                      .intersection(
                        BareMetalSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Indicates whether bare metal instance types must be included, excluded, or required.</p> <ul> <li> <p>To include bare metal instance types, specify <code>included</code>.</p> </li> <li> <p>To require only bare metal instance types, specify <code>required</code>.</p> </li> <li> <p>To exclude bare metal instance types, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>excluded</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    BurstablePerformance: z
                      .intersection(
                        BurstablePerformanceSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Indicates whether burstable performance T instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a>.</p> <ul> <li> <p>To include burstable performance instance types, specify <code>included</code>.</p> </li> <li> <p>To require only burstable performance instance types, specify <code>required</code>.</p> </li> <li> <p>To exclude burstable performance instance types, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>excluded</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    RequireHibernateSupport: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Indicates whether instance types must support hibernation for On-Demand Instances.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a>.</p> <p>Default: <code>false</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    NetworkInterfaceCount: z
                      .intersection(
                        z
                          .object({
                            Min: z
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
                                      'The minimum number of network interfaces. To specify no minimum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                            Max: z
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
                                      'The maximum number of network interfaces. To specify no maximum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description: 'The minimum and maximum number of network interfaces.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The minimum and maximum number of network interfaces.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                      )
                      .exactOptional(),
                    LocalStorage: z
                      .intersection(
                        LocalStorageSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p>To include instance types with instance store volumes, specify <code>included</code>.</p> </li> <li> <p>To require only instance types with instance store volumes, specify <code>required</code>.</p> </li> <li> <p>To exclude instance types with instance store volumes, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>included</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    LocalStorageTypes: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(LocalStorageTypeSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: <code>hdd</code> and <code>ssd</code> </p>',
                          }),
                      )
                      .exactOptional(),
                    TotalLocalStorageGB: z
                      .intersection(
                        z
                          .object({
                            Min: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'The minimum amount of total local storage, in GB. To specify no minimum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                            Max: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'The maximum amount of total local storage, in GB. To specify no maximum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The minimum and maximum amount of total local storage, in GB.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The minimum and maximum amount of total local storage, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                      )
                      .exactOptional(),
                    BaselineEbsBandwidthMbps: z
                      .intersection(
                        z
                          .object({
                            Min: z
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
                                      'The minimum baseline bandwidth, in Mbps. To specify no minimum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                            Max: z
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
                                      'The maximum baseline bandwidth, in Mbps. To specify no maximum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                      )
                      .exactOptional(),
                    AcceleratorTypes: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(AcceleratorTypeSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The accelerator types that must be on the instance type.</p> <ul> <li> <p>To include instance types with GPU hardware, specify <code>gpu</code>.</p> </li> <li> <p>To include instance types with FPGA hardware, specify <code>fpga</code>.</p> </li> <li> <p>To include instance types with inference hardware, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                          }),
                      )
                      .exactOptional(),
                    AcceleratorCount: z
                      .intersection(
                        z
                          .object({
                            Min: z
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
                                      'The minimum number of accelerators. To specify no minimum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                            Max: z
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
                                      'The maximum number of accelerators. To specify no maximum limit, omit this parameter. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                      )
                      .exactOptional(),
                    AcceleratorManufacturers: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(AcceleratorManufacturerSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                          }),
                      )
                      .exactOptional(),
                    AcceleratorNames: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(AcceleratorNameSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The accelerators that must be on the instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code> vu9p</code>.</p> </li> <li> <p>For instance types with Amazon Web Services Inferentia chips, specify <code>inferentia</code>.</p> </li> <li> <p>For instance types with NVIDIA GRID K520 GPUs, specify <code>k520</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                          }),
                      )
                      .exactOptional(),
                    AcceleratorTotalMemoryMiB: z
                      .intersection(
                        z
                          .object({
                            Min: z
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
                                      'The minimum amount of accelerator memory, in MiB. To specify no minimum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                            Max: z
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
                                      'The maximum amount of accelerator memory, in MiB. To specify no maximum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The minimum and maximum amount of total accelerator memory, in MiB.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The minimum and maximum amount of total accelerator memory, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                      )
                      .exactOptional(),
                    NetworkBandwidthGbps: z
                      .intersection(
                        z
                          .object({
                            Min: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'The minimum amount of network bandwidth, in Gbps. To specify no minimum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                            Max: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'The maximum amount of network bandwidth, in Gbps. To specify no maximum limit, omit this parameter.',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                          }),
                      )
                      .exactOptional(),
                    AllowedInstanceTypes: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(z.intersection(AllowedInstanceTypeSchema, z.any()))
                            .min(0)
                            .max(400),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      "<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p>",
                  }),
              )
              .exactOptional(),
            PrivateDnsNameOptions: z
              .intersection(
                z
                  .object({
                    HostnameType: z
                      .intersection(
                        HostnameTypeSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The type of hostname for Amazon EC2 instances. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address. For IPv6 native subnets, an instance DNS name must be based on the instance ID. For dual-stack subnets, you can specify whether DNS names use the instance IPv4 address or the instance ID.',
                          }),
                      )
                      .exactOptional(),
                    EnableResourceNameDnsARecord: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              'Indicates whether to respond to DNS queries for instance hostnames with DNS A records.',
                          }),
                      )
                      .exactOptional(),
                    EnableResourceNameDnsAAAARecord: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              'Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes the options for instance hostnames.' }),
                z
                  .any()
                  .meta({
                    description:
                      'The options for the instance hostname. The default values are inherited from the subnet.',
                  }),
              )
              .exactOptional(),
            MaintenanceOptions: z
              .intersection(
                LaunchTemplateInstanceMaintenanceOptionsRequestSchema,
                z.any().meta({ description: 'The maintenance options for the instance.' }),
              )
              .exactOptional(),
            DisableApiStop: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to enable the instance for stop protection. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Stop_Start.html#Using_StopProtection">Stop protection</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The information to include in the launch template.</p> <note> <p>You must specify at least one parameter for the launch template data.</p> </note>',
          }),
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
        Action: z.literal('CreateLaunchTemplate'),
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
    '/#Action=CreateLaunchTemplate',
    describeRoute({
      operationId: 'POST_CreateLaunchTemplate',
      description:
        '<p>Creates a launch template.</p> <p>A launch template contains the parameters to launch an instance. When you launch an instance using <a>RunInstances</a>, you can specify a launch template instead of providing the launch parameters in the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">Launch an instance from a launch template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you want to clone an existing launch template as the basis for creating a new launch template, you can use the Amazon EC2 console. The API, SDKs, and CLI do not support cloning a template. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#create-launch-template-from-existing-launch-template">Create a launch template from an existing launch template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLaunchTemplateResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateLaunchTemplate'), Version: z.literal('2016-11-15') }),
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
