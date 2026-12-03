import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TargetCapacityUnitTypeSchema,
  ImageIdSchema,
  InstanceTypeSchema,
  KeyPairNameSchema,
  InstanceIpv6AddressSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
  TagSchema,
  NetworkInterfaceIdSchema,
  DateTimeSchema,
  SnapshotIdSchema,
  BareMetalSchema,
  BurstablePerformanceSchema,
  LocalStorageSchema,
  RequestSpotFleetResponseSchema,
  AllocationStrategySchema,
  OnDemandAllocationStrategySchema,
  ExcessCapacityTerminationPolicySchema,
  FleetTypeSchema,
  InstanceInterruptionBehaviorSchema,
  IamInstanceProfileSpecificationSchema,
  SpotPlacementSchema,
  SensitiveUserDataSchema,
  AcceleratorManufacturerSchema,
  AcceleratorNameSchema,
  AcceleratorTypeSchema,
  AllowedInstanceTypeSchema,
  ClassicLoadBalancerSchema,
  CpuManufacturerSchema,
  VolumeTypeSchema,
  ExcludedInstanceTypeSchema,
  FleetLaunchTemplateSpecificationSchema,
  GroupIdentifierSchema,
  InstanceGenerationSchema,
  ResourceTypeSchema,
  LocalStorageTypeSchema,
  ReplacementStrategySchema,
  TargetGroupSchema,
} from '../components'

export const actionRequestSpotFleetHandler = new Hono()
  .get(
    '/#Action=RequestSpotFleet',
    describeRoute({
      operationId: 'GET_RequestSpotFleet',
      description:
        '<p>Creates a Spot Fleet request.</p> <p>The Spot Fleet request specifies the total target capacity and the On-Demand target capacity. Amazon EC2 calculates the difference between the total capacity and On-Demand capacity, and launches the difference as Spot capacity.</p> <p>You can submit a single request that includes multiple launch specifications that vary by instance type, AMI, Availability Zone, or subnet.</p> <p>By default, the Spot Fleet requests Spot Instances in the Spot Instance pool where the price per unit is the lowest. Each launch specification can include its own instance weighting that reflects the value of the instance type to your application workload.</p> <p>Alternatively, you can specify that the Spot Fleet distribute the target capacity across the Spot pools included in its launch specifications. By ensuring that the Spot Instances in your Spot Fleet are in different Spot pools, you can improve the availability of your fleet.</p> <p>You can specify tags for the Spot Fleet request and instances launched by the fleet. You cannot tag other resource types in a Spot Fleet request because only the <code>spot-fleet-request</code> and <code>instance</code> resource types are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-requests.html">Spot Fleet requests</a> in the <i>Amazon EC2 User Guide</i>.</p> <important> <p>We strongly discourage using the RequestSpotFleet API because it is a legacy API with no planned investment. For options for requesting Spot Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-best-practices.html#which-spot-request-method-to-use">Which is the best Spot request method to use?</a> in the <i>Amazon EC2 User Guide</i>.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RequestSpotFleetResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        SpotFleetRequestConfig: z
          .object({
            AllocationStrategy: z
              .intersection(
                AllocationStrategySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The strategy that determines how to allocate the target Spot Instance capacity across the Spot Instance pools specified by the Spot Fleet launch configuration. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-allocation-strategy.html">Allocation strategies for Spot Instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <dl> <dt>priceCapacityOptimized (recommended)</dt> <dd> <p>Spot Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means that we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. Spot Fleet then requests Spot Instances from the lowest priced of these pools.</p> </dd> <dt>capacityOptimized</dt> <dd> <p>Spot Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means that we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. To give certain instance types a higher chance of launching first, use <code>capacityOptimizedPrioritized</code>. Set a priority for each instance type by using the <code>Priority</code> parameter for <code>LaunchTemplateOverrides</code>. You can assign the same priority to different <code>LaunchTemplateOverrides</code>. EC2 implements the priorities on a best-effort basis, but optimizes for capacity first. <code>capacityOptimizedPrioritized</code> is supported only if your Spot Fleet uses a launch template. Note that if the <code>OnDemandAllocationStrategy</code> is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity.</p> </dd> <dt>diversified</dt> <dd> <p>Spot Fleet requests instances from all of the Spot Instance pools that you specify.</p> </dd> <dt>lowestPrice</dt> <dd> <p>Spot Fleet requests instances from the lowest priced Spot Instance pool that has available capacity. If the lowest priced pool doesn\'t have available capacity, the Spot Instances come from the next lowest priced pool that has available capacity. If a pool runs out of capacity before fulfilling your desired capacity, Spot Fleet will continue to fulfill your request by drawing from the next lowest priced pool. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. Because this strategy only considers instance price and not capacity availability, it might lead to high interruption rates.</p> </dd> </dl> <p>Default: <code>lowestPrice</code> </p>',
                  }),
              )
              .exactOptional(),
            OnDemandAllocationStrategy: z
              .intersection(
                OnDemandAllocationStrategySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order of the launch template overrides to use in fulfilling On-Demand capacity. If you specify <code>lowestPrice</code>, Spot Fleet uses price to determine the order, launching the lowest price first. If you specify <code>prioritized</code>, Spot Fleet uses the priority that you assign to each Spot Fleet launch template override, launching the highest priority first. If you do not specify a value, Spot Fleet defaults to <code>lowestPrice</code>.',
                  }),
              )
              .exactOptional(),
            SpotMaintenanceStrategies: z
              .intersection(
                z
                  .object({
                    CapacityRebalance: z
                      .intersection(
                        z
                          .object({
                            ReplacementStrategy: z
                              .intersection(
                                ReplacementStrategySchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>The replacement strategy to use. Only available for fleets of type <code>maintain</code>.</p> <p> <code>launch</code> - Spot Fleet launches a new replacement Spot Instance when a rebalance notification is emitted for an existing Spot Instance in the fleet. Spot Fleet does not terminate the instances that receive a rebalance notification. You can terminate the old instances, or you can leave them running. You are charged for all instances while they are running. </p> <p> <code>launch-before-terminate</code> - Spot Fleet launches a new replacement Spot Instance when a rebalance notification is emitted for an existing Spot Instance in the fleet, and then, after a delay that you specify (in <code>TerminationDelay</code>), terminates the instances that received a rebalance notification.</p>',
                                  }),
                              )
                              .exactOptional(),
                            TerminationDelay: z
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
                                      '<p>The amount of time (in seconds) that Amazon EC2 waits before terminating the old Spot Instance after launching a new replacement Spot Instance.</p> <p>Required when <code>ReplacementStrategy</code> is set to <code>launch-before-terminate</code>.</p> <p>Not valid when <code>ReplacementStrategy</code> is set to <code>launch</code>.</p> <p>Valid values: Minimum value of <code>120</code> seconds. Maximum value of <code>7200</code> seconds.</p>',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The Spot Instance replacement strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being interrupted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-capacity-rebalance.html">Capacity rebalancing</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              'The Spot Instance replacement strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being interrupted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-capacity-rebalance.html">Capacity rebalancing</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.',
                  }),
              )
              .exactOptional(),
            ClientToken: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A unique, case-sensitive identifier that you provide to ensure the idempotency of your listings. This helps to avoid duplicate listings. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring Idempotency</a>.',
                  }),
              )
              .exactOptional(),
            ExcessCapacityTerminationPolicy: z
              .intersection(
                ExcessCapacityTerminationPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates whether running instances should be terminated if you decrease the target capacity of the Spot Fleet request below the current size of the Spot Fleet.</p> <p>Supported only for fleets of type <code>maintain</code>.</p>',
                  }),
              )
              .exactOptional(),
            FulfilledCapacity: z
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
                      'The number of units fulfilled by this request compared to the set target capacity. You cannot set this value.',
                  }),
              )
              .exactOptional(),
            OnDemandFulfilledCapacity: z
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
                      'The number of On-Demand units fulfilled by this request compared to the set target On-Demand capacity.',
                  }),
              )
              .exactOptional(),
            IamFleetRole: z.intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that grants the Spot Fleet the permission to request, launch, terminate, and tag instances on your behalf. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-requests.html#spot-fleet-prerequisites">Spot Fleet prerequisites</a> in the <i>Amazon EC2 User Guide</i>. Spot Fleet can terminate Spot Instances on your behalf when you cancel its Spot Fleet request using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CancelSpotFleetRequests">CancelSpotFleetRequests</a> or when the Spot Fleet request expires, if you set <code>TerminateInstancesWithExpiration</code>.',
                }),
            ),
            LaunchSpecifications: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.intersection(
                      z
                        .object({
                          SecurityGroups: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.intersection(GroupIdentifierSchema, z.any())),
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
                            .intersection(
                              StringSchema,
                              z.any().meta({ description: 'Deprecated.' }),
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
                                                        typeof val === 'string' &&
                                                        /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                    z
                                                      .any()
                                                      .meta({
                                                        description: 'The ID of the snapshot.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                VolumeSize: z
                                                  .intersection(
                                                    z.preprocess(
                                                      (val) =>
                                                        typeof val === 'string' &&
                                                        /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                        typeof val === 'string' &&
                                                        /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                description:
                                                  'Describes a block device for an EBS volume.',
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
                                    "One or more block devices that are mapped to the Spot Instances. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume encryption status.",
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
                                    "<p>Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p> <p>Default: <code>false</code> </p>",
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
                            .intersection(
                              ImageIdSchema,
                              z.any().meta({ description: 'The ID of the AMI.' }),
                            )
                            .exactOptional(),
                          InstanceType: z
                            .intersection(
                              InstanceTypeSchema,
                              z.any().meta({ description: 'The instance type.' }),
                            )
                            .exactOptional(),
                          KernelId: z
                            .intersection(
                              StringSchema,
                              z.any().meta({ description: 'The ID of the kernel.' }),
                            )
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
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>Enables monitoring for the instance.</p> <p>Default: <code>false</code> </p>',
                                        }),
                                    )
                                    .exactOptional(),
                                })
                                .meta({ description: 'Describes whether monitoring is enabled.' }),
                              z
                                .any()
                                .meta({
                                  description: 'Enable or disable monitoring for the instances.',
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(
                                                z.intersection(SecurityGroupIdSchema, z.any()),
                                              ),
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(
                                                z.intersection(InstanceIpv6AddressSchema, z.any()),
                                              ),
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
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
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
                                                            .meta({
                                                              description:
                                                                'The private IPv4 address.',
                                                            }),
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(
                                                z.intersection(
                                                  Ipv4PrefixSpecificationRequestSchema,
                                                  z.any(),
                                                ),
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(
                                                z.intersection(
                                                  Ipv6PrefixSpecificationRequestSchema,
                                                  z.any(),
                                                ),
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                    '<p>One or more network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network interface.</p> <note> <p> <code>SpotFleetLaunchSpecification</code> currently does not support Elastic Fabric Adapter (EFA). To specify an EFA, you must use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_LaunchTemplateConfig.html">LaunchTemplateConfig</a>.</p> </note>',
                                }),
                            )
                            .exactOptional(),
                          Placement: z
                            .intersection(
                              SpotPlacementSchema,
                              z.any().meta({ description: 'The placement information.' }),
                            )
                            .exactOptional(),
                          RamdiskId: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The ID of the RAM disk. Some kernels require additional drivers at launch. Check the kernel requirements for information about whether you need to specify a RAM disk. To find kernel requirements, refer to the Amazon Web Services Resource Center and search for the kernel ID.',
                                }),
                            )
                            .exactOptional(),
                          SpotPrice: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>',
                                }),
                            )
                            .exactOptional(),
                          SubnetId: z
                            .intersection(
                              SubnetIdSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The IDs of the subnets in which to launch the instances. To specify multiple subnets, separate them using commas; for example, "subnet-1234abcdeexample1, subnet-0987cdef6example2".',
                                }),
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
                          WeightedCapacity: z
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
                                    '<p>The number of units provided by the specified instance type. These are the same units that you chose to set the target capacity in terms of instances, or a performance characteristic such as vCPUs, memory, or I/O.</p> <p>If the target capacity divided by this value is not a whole number, Amazon EC2 rounds the number of instances to the next whole number. If this value is not specified, the default is 1.</p>',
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
                                                  'The type of resource. Currently, the only resource type that is supported is <code>instance</code>. To tag the Spot Fleet request on creation, use the <code>TagSpecifications</code> parameter in <code> <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotFleetRequestConfigData.html">SpotFleetRequestConfigData</a> </code>.',
                                              }),
                                          )
                                          .exactOptional(),
                                        Tags: z
                                          .intersection(
                                            z.preprocess(
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(z.intersection(TagSchema, z.any())),
                                            ),
                                            z.any().meta({ description: 'The tags.' }),
                                          )
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'The tags for a Spot Fleet resource.' }),
                                    z.any(),
                                  ),
                                ),
                              ),
                              z.any().meta({ description: 'The tags to apply during creation.' }),
                            )
                            .exactOptional(),
                          InstanceRequirements: z
                            .intersection(
                              z
                                .object({
                                  VCpuCount: z
                                    .intersection(
                                      z
                                        .object({
                                          Min: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum number of vCPUs. If the value is <code>0</code>, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum number of vCPUs. If this parameter is not specified, there is no maximum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description: 'The minimum and maximum number of vCPUs.',
                                        }),
                                      z
                                        .any()
                                        .meta({
                                          description: 'The minimum and maximum number of vCPUs.',
                                        }),
                                    )
                                    .exactOptional(),
                                  MemoryMiB: z
                                    .intersection(
                                      z
                                        .object({
                                          Min: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum amount of memory, in MiB. If this parameter is not specified, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum amount of memory, in MiB. If this parameter is not specified, there is no maximum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'The minimum and maximum amount of memory, in MiB.',
                                        }),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The minimum and maximum amount of memory, in MiB.',
                                        }),
                                    )
                                    .exactOptional(),
                                  CpuManufacturers: z
                                    .intersection(
                                      z.preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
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
                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                    val,
                                                  )
                                                    ? Number(val)
                                                    : val,
                                                z.number(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum amount of memory per vCPU, in GiB. If this parameter is not specified, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                    val,
                                                  )
                                                    ? Number(val)
                                                    : val,
                                                z.number(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum amount of memory per vCPU, in GiB. If this parameter is not specified, there is no maximum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            '<p>The minimum and maximum amount of memory per vCPU, in GiB.</p> <p/>',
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
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z
                                          .array(
                                            z.intersection(ExcludedInstanceTypeSchema, z.any()),
                                          )
                                          .min(0)
                                          .max(400),
                                      ),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            "<p>The instance types to exclude.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                        }),
                                    )
                                    .exactOptional(),
                                  InstanceGenerations: z
                                    .intersection(
                                      z.preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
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
                                            '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>100</code> </p>',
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
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum number of network interfaces. If this parameter is not specified, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum number of network interfaces. If this parameter is not specified, there is no maximum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'The minimum and maximum number of network interfaces.',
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
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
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
                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                    val,
                                                  )
                                                    ? Number(val)
                                                    : val,
                                                z.number(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum amount of total local storage, in GB. If this parameter is not specified, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                    val,
                                                  )
                                                    ? Number(val)
                                                    : val,
                                                z.number(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum amount of total local storage, in GB. If this parameter is not specified, there is no maximum limit.',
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
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum baseline bandwidth, in Mbps. If this parameter is not specified, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum baseline bandwidth, in Mbps. If this parameter is not specified, there is no maximum limit.',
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
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.intersection(AcceleratorTypeSchema, z.any())),
                                      ),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>The accelerator types that must be on the instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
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
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum number of accelerators. If this parameter is not specified, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum number of accelerators. If this parameter is not specified, there is no maximum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance.',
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
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z.intersection(AcceleratorManufacturerSchema, z.any()),
                                        ),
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
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.intersection(AcceleratorNameSchema, z.any())),
                                      ),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>The accelerators that must be on the instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> <li> <p>For instance types with Amazon Web Services Inferentia chips, specify <code>inferentia</code>.</p> </li> <li> <p>For instance types with NVIDIA GRID K520 GPUs, specify <code>k520</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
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
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum amount of accelerator memory, in MiB. If this parameter is not specified, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum amount of accelerator memory, in MiB. If this parameter is not specified, there is no maximum limit.',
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
                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                    val,
                                                  )
                                                    ? Number(val)
                                                    : val,
                                                z.number(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum amount of network bandwidth, in Gbps. If this parameter is not specified, there is no minimum limit.',
                                                }),
                                            )
                                            .exactOptional(),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                    val,
                                                  )
                                                    ? Number(val)
                                                    : val,
                                                z.number(),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The maximum amount of network bandwidth, in Gbps. If this parameter is not specified, there is no maximum limit.',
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
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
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
                                    "<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Describes the launch specification for one or more Spot Instances. If you include On-Demand capacity in your fleet request or want to specify an EFA network device, you can\'t use <code>SpotFleetLaunchSpecification</code>; you must use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_LaunchTemplateConfig.html">LaunchTemplateConfig</a>.',
                        }),
                      z.any(),
                    ),
                  ),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "The launch specifications for the Spot Fleet request. If you specify <code>LaunchSpecifications</code>, you can't specify <code>LaunchTemplateConfigs</code>. If you include On-Demand capacity in your request, you must use <code>LaunchTemplateConfigs</code>.",
                  }),
              )
              .exactOptional(),
            LaunchTemplateConfigs: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.intersection(
                      z
                        .object({
                          LaunchTemplateSpecification: z
                            .intersection(
                              FleetLaunchTemplateSpecificationSchema,
                              z.any().meta({ description: 'The launch template.' }),
                            )
                            .exactOptional(),
                          Overrides: z
                            .intersection(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.intersection(
                                    z
                                      .object({
                                        InstanceType: z
                                          .intersection(
                                            InstanceTypeSchema,
                                            z.any().meta({ description: 'The instance type.' }),
                                          )
                                          .exactOptional(),
                                        SpotPrice: z
                                          .intersection(
                                            StringSchema,
                                            z
                                              .any()
                                              .meta({
                                                description:
                                                  '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>',
                                              }),
                                          )
                                          .exactOptional(),
                                        SubnetId: z
                                          .intersection(
                                            SubnetIdSchema,
                                            z
                                              .any()
                                              .meta({
                                                description:
                                                  'The ID of the subnet in which to launch the instances.',
                                              }),
                                          )
                                          .exactOptional(),
                                        AvailabilityZone: z
                                          .intersection(
                                            StringSchema,
                                            z
                                              .any()
                                              .meta({
                                                description:
                                                  'The Availability Zone in which to launch the instances.',
                                              }),
                                          )
                                          .exactOptional(),
                                        WeightedCapacity: z
                                          .intersection(
                                            z.preprocess(
                                              (val) =>
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                  val,
                                                )
                                                  ? Number(val)
                                                  : val,
                                              z.number(),
                                            ),
                                            z
                                              .any()
                                              .meta({
                                                description:
                                                  'The number of units provided by the specified instance type.',
                                              }),
                                          )
                                          .exactOptional(),
                                        Priority: z
                                          .intersection(
                                            z.preprocess(
                                              (val) =>
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                  val,
                                                )
                                                  ? Number(val)
                                                  : val,
                                              z.number(),
                                            ),
                                            z
                                              .any()
                                              .meta({
                                                description:
                                                  '<p>The priority for the launch template override. The highest priority is launched first.</p> <p>If <code>OnDemandAllocationStrategy</code> is set to <code>prioritized</code>, Spot Fleet uses priority to determine which launch template override to use first in fulfilling On-Demand capacity.</p> <p>If the Spot <code>AllocationStrategy</code> is set to <code>capacityOptimizedPrioritized</code>, Spot Fleet uses priority on a best-effort basis to determine which launch template override to use in fulfilling Spot capacity, but optimizes for capacity first.</p> <p>Valid values are whole numbers starting at <code>0</code>. The lower the number, the higher the priority. If no number is set, the launch template override has the lowest priority. You can set the same priority for different launch template overrides.</p>',
                                              }),
                                          )
                                          .exactOptional(),
                                        InstanceRequirements: z
                                          .intersection(
                                            z
                                              .object({
                                                VCpuCount: z
                                                  .intersection(
                                                    z
                                                      .object({
                                                        Min: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum number of vCPUs. If the value is <code>0</code>, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum number of vCPUs. If this parameter is not specified, there is no maximum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'The minimum and maximum number of vCPUs.',
                                                      }),
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          'The minimum and maximum number of vCPUs.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                MemoryMiB: z
                                                  .intersection(
                                                    z
                                                      .object({
                                                        Min: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum amount of memory, in MiB. If this parameter is not specified, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum amount of memory, in MiB. If this parameter is not specified, there is no maximum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'The minimum and maximum amount of memory, in MiB.',
                                                      }),
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          'The minimum and maximum amount of memory, in MiB.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                CpuManufacturers: z
                                                  .intersection(
                                                    z.preprocess(
                                                      (val) =>
                                                        val === undefined || Array.isArray(val)
                                                          ? val
                                                          : [val],
                                                      z.array(
                                                        z.intersection(
                                                          CpuManufacturerSchema,
                                                          z.any(),
                                                        ),
                                                      ),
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
                                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                                  val,
                                                                )
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum amount of memory per vCPU, in GiB. If this parameter is not specified, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                                  val,
                                                                )
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum amount of memory per vCPU, in GiB. If this parameter is not specified, there is no maximum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          '<p>The minimum and maximum amount of memory per vCPU, in GiB.</p> <p/>',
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
                                                      (val) =>
                                                        val === undefined || Array.isArray(val)
                                                          ? val
                                                          : [val],
                                                      z
                                                        .array(
                                                          z.intersection(
                                                            ExcludedInstanceTypeSchema,
                                                            z.any(),
                                                          ),
                                                        )
                                                        .min(0)
                                                        .max(400),
                                                    ),
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          "<p>The instance types to exclude.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                InstanceGenerations: z
                                                  .intersection(
                                                    z.preprocess(
                                                      (val) =>
                                                        val === undefined || Array.isArray(val)
                                                          ? val
                                                          : [val],
                                                      z.array(
                                                        z.intersection(
                                                          InstanceGenerationSchema,
                                                          z.any(),
                                                        ),
                                                      ),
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
                                                        typeof val === 'string' &&
                                                        /^-?(?:0|[1-9]\d*)$/.test(val)
                                                          ? Number(val)
                                                          : val,
                                                      z.number().int(),
                                                    ),
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>100</code> </p>',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OnDemandMaxPricePercentageOverLowestPrice: z
                                                  .intersection(
                                                    z.preprocess(
                                                      (val) =>
                                                        typeof val === 'string' &&
                                                        /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum number of network interfaces. If this parameter is not specified, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum number of network interfaces. If this parameter is not specified, there is no maximum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'The minimum and maximum number of network interfaces.',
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
                                                      (val) =>
                                                        val === undefined || Array.isArray(val)
                                                          ? val
                                                          : [val],
                                                      z.array(
                                                        z.intersection(
                                                          LocalStorageTypeSchema,
                                                          z.any(),
                                                        ),
                                                      ),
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
                                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                                  val,
                                                                )
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum amount of total local storage, in GB. If this parameter is not specified, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                                  val,
                                                                )
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum amount of total local storage, in GB. If this parameter is not specified, there is no maximum limit.',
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
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum baseline bandwidth, in Mbps. If this parameter is not specified, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum baseline bandwidth, in Mbps. If this parameter is not specified, there is no maximum limit.',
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
                                                      (val) =>
                                                        val === undefined || Array.isArray(val)
                                                          ? val
                                                          : [val],
                                                      z.array(
                                                        z.intersection(
                                                          AcceleratorTypeSchema,
                                                          z.any(),
                                                        ),
                                                      ),
                                                    ),
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          '<p>The accelerator types that must be on the instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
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
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum number of accelerators. If this parameter is not specified, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum number of accelerators. If this parameter is not specified, there is no maximum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance.',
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
                                                      (val) =>
                                                        val === undefined || Array.isArray(val)
                                                          ? val
                                                          : [val],
                                                      z.array(
                                                        z.intersection(
                                                          AcceleratorManufacturerSchema,
                                                          z.any(),
                                                        ),
                                                      ),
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
                                                      (val) =>
                                                        val === undefined || Array.isArray(val)
                                                          ? val
                                                          : [val],
                                                      z.array(
                                                        z.intersection(
                                                          AcceleratorNameSchema,
                                                          z.any(),
                                                        ),
                                                      ),
                                                    ),
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          '<p>The accelerators that must be on the instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> <li> <p>For instance types with Amazon Web Services Inferentia chips, specify <code>inferentia</code>.</p> </li> <li> <p>For instance types with NVIDIA GRID K520 GPUs, specify <code>k520</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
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
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum amount of accelerator memory, in MiB. If this parameter is not specified, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number().int(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum amount of accelerator memory, in MiB. If this parameter is not specified, there is no maximum limit.',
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
                                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                                  val,
                                                                )
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The minimum amount of network bandwidth, in Gbps. If this parameter is not specified, there is no minimum limit.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        Max: z
                                                          .intersection(
                                                            z.preprocess(
                                                              (val) =>
                                                                typeof val === 'string' &&
                                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                                  val,
                                                                )
                                                                  ? Number(val)
                                                                  : val,
                                                              z.number(),
                                                            ),
                                                            z
                                                              .any()
                                                              .meta({
                                                                description:
                                                                  'The maximum amount of network bandwidth, in Gbps. If this parameter is not specified, there is no maximum limit.',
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
                                                      (val) =>
                                                        val === undefined || Array.isArray(val)
                                                          ? val
                                                          : [val],
                                                      z
                                                        .array(
                                                          z.intersection(
                                                            AllowedInstanceTypeSchema,
                                                            z.any(),
                                                          ),
                                                        )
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
                                                  "<p>The instance requirements. When you specify instance requirements, Amazon EC2 will identify instance types with the provided requirements, and then use your On-Demand and Spot allocation strategies to launch instances from these instance types, in the same way as when you specify a list of instance types.</p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                              }),
                                          )
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Describes overrides for a launch template.',
                                      }),
                                    z.any(),
                                  ),
                                ),
                              ),
                              z
                                .any()
                                .meta({
                                  description:
                                    'Any parameters that you specify override the same parameters in the launch template.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: 'Describes a launch template and overrides.' }),
                      z.any(),
                    ),
                  ),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "The launch template and overrides. If you specify <code>LaunchTemplateConfigs</code>, you can't specify <code>LaunchSpecifications</code>. If you include On-Demand capacity in your request, you must use <code>LaunchTemplateConfigs</code>.",
                  }),
              )
              .exactOptional(),
            SpotPrice: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>',
                  }),
              )
              .exactOptional(),
            TargetCapacity: z.intersection(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z
                .any()
                .meta({
                  description:
                    'The number of units to request for the Spot Fleet. You can choose to set the target capacity in terms of instances or a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.',
                }),
            ),
            OnDemandTargetCapacity: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The number of On-Demand units to request. You can choose to set the target capacity in terms of instances or a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.',
                  }),
              )
              .exactOptional(),
            OnDemandMaxTotalPrice: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The maximum amount per hour for On-Demand Instances that you're willing to pay. You can use the <code>onDemandMaxTotalPrice</code> parameter, the <code>spotMaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, Spot Fleet will launch instances until it reaches the maximum amount you're willing to pay. When the maximum amount you're willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity.",
                  }),
              )
              .exactOptional(),
            SpotMaxTotalPrice: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The maximum amount per hour for Spot Instances that you're willing to pay. You can use the <code>spotdMaxTotalPrice</code> parameter, the <code>onDemandMaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, Spot Fleet will launch instances until it reaches the maximum amount you're willing to pay. When the maximum amount you're willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity.",
                  }),
              )
              .exactOptional(),
            TerminateInstancesWithExpiration: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether running Spot Instances are terminated when the Spot Fleet request expires.',
                  }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                FleetTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of request. Indicates whether the Spot Fleet only requests the target capacity or also attempts to maintain it. When this value is <code>request</code>, the Spot Fleet only places the required requests. It does not attempt to replenish Spot Instances if capacity is diminished, nor does it submit requests in alternative Spot pools if capacity is not available. When this value is <code>maintain</code>, the Spot Fleet maintains the target capacity. The Spot Fleet places the required requests to meet capacity and automatically replenishes any interrupted instances. Default: <code>maintain</code>. <code>instant</code> is listed but is not used by Spot Fleet.',
                  }),
              )
              .exactOptional(),
            ValidFrom: z
              .intersection(
                DateTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The start date and time of the request, in UTC format (<i>YYYY</i>-<i>MM</i>-<i>DD</i>T<i>HH</i>:<i>MM</i>:<i>SS</i>Z). By default, Amazon EC2 starts fulfilling the request immediately.',
                  }),
              )
              .exactOptional(),
            ValidUntil: z
              .intersection(
                DateTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The end date and time of the request, in UTC format (<i>YYYY</i>-<i>MM</i>-<i>DD</i>T<i>HH</i>:<i>MM</i>:<i>SS</i>Z). After the end date and time, no new Spot Instance requests are placed or able to fulfill the request. If no value is specified, the Spot Fleet request remains until you cancel it.',
                  }),
              )
              .exactOptional(),
            ReplaceUnhealthyInstances: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Indicates whether Spot Fleet should replace unhealthy instances.',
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
            LoadBalancersConfig: z
              .intersection(
                z
                  .object({
                    ClassicLoadBalancersConfig: z
                      .intersection(
                        z
                          .object({
                            ClassicLoadBalancers: z
                              .intersection(
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z
                                    .array(z.intersection(ClassicLoadBalancerSchema, z.any()))
                                    .min(1)
                                    .max(5),
                                ),
                                z
                                  .any()
                                  .meta({ description: 'One or more Classic Load Balancers.' }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Describes the Classic Load Balancers to attach to a Spot Fleet. Spot Fleet registers the running Spot Instances with these Classic Load Balancers.',
                          }),
                        z.any().meta({ description: 'The Classic Load Balancers.' }),
                      )
                      .exactOptional(),
                    TargetGroupsConfig: z
                      .intersection(
                        z
                          .object({
                            TargetGroups: z
                              .intersection(
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.intersection(TargetGroupSchema, z.any())).min(1).max(5),
                                ),
                                z.any().meta({ description: 'One or more target groups.' }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Describes the target groups to attach to a Spot Fleet. Spot Fleet registers the running Spot Instances with these target groups.',
                          }),
                        z.any().meta({ description: 'The target groups.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Describes the Classic Load Balancers and target groups to attach to a Spot Fleet request.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more Classic Load Balancers and target groups to attach to the Spot Fleet request. Spot Fleet registers the running Spot Instances with the specified Classic Load Balancers and target groups.</p> <p>With Network Load Balancers, Spot Fleet cannot register instances that have the following instance types: C1, CC1, CC2, CG1, CG2, CR1, CS1, G1, G2, HI1, HS1, M1, M2, M3, and T1.</p>',
                  }),
              )
              .exactOptional(),
            InstancePoolsToUseCount: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      '<p>The number of Spot pools across which to allocate your target Spot capacity. Valid only when Spot <b>AllocationStrategy</b> is set to <code>lowest-price</code>. Spot Fleet selects the cheapest Spot pools and evenly allocates your target Spot capacity across the number of Spot pools that you specify.</p> <p>Note that Spot Fleet attempts to draw Spot Instances from the number of pools that you specify on a best effort basis. If a pool runs out of Spot capacity before fulfilling your target capacity, Spot Fleet will continue to fulfill your request by drawing from the next cheapest pool. To ensure that your target capacity is met, you might receive Spot Instances from more than the number of pools that you specified. Similarly, if most of the pools have no Spot capacity, you might receive your full target capacity from fewer than the number of pools that you specified.</p>',
                  }),
              )
              .exactOptional(),
            Context: z
              .intersection(StringSchema, z.any().meta({ description: 'Reserved.' }))
              .exactOptional(),
            TargetCapacityUnitType: z
              .intersection(
                TargetCapacityUnitTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The unit for the target capacity. <code>TargetCapacityUnitType</code> can only be specified when <code>InstanceRequirements</code> is specified.</p> <p>Default: <code>units</code> (translates to number of instances)</p>',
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
                                .meta({ description: 'The type of resource to tag on creation.' }),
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
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The key-value pair for tagging the Spot Fleet request on creation. The value for <code>ResourceType</code> must be <code>spot-fleet-request</code>, otherwise the Spot Fleet request fails. To tag instances at launch, specify the tags in the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#create-launch-template">launch template</a> (valid only if you use <code>LaunchTemplateConfigs</code>) or in the <code> <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotFleetTagSpecification.html">SpotFleetTagSpecification</a> </code> (valid only if you use <code>LaunchSpecifications</code>). For information about tagging after launch, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#tag-resources">Tagging Your Resources</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the configuration of a Spot Fleet request.' }),
        Action: z.literal('RequestSpotFleet'),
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
    '/#Action=RequestSpotFleet',
    describeRoute({
      operationId: 'POST_RequestSpotFleet',
      description:
        '<p>Creates a Spot Fleet request.</p> <p>The Spot Fleet request specifies the total target capacity and the On-Demand target capacity. Amazon EC2 calculates the difference between the total capacity and On-Demand capacity, and launches the difference as Spot capacity.</p> <p>You can submit a single request that includes multiple launch specifications that vary by instance type, AMI, Availability Zone, or subnet.</p> <p>By default, the Spot Fleet requests Spot Instances in the Spot Instance pool where the price per unit is the lowest. Each launch specification can include its own instance weighting that reflects the value of the instance type to your application workload.</p> <p>Alternatively, you can specify that the Spot Fleet distribute the target capacity across the Spot pools included in its launch specifications. By ensuring that the Spot Instances in your Spot Fleet are in different Spot pools, you can improve the availability of your fleet.</p> <p>You can specify tags for the Spot Fleet request and instances launched by the fleet. You cannot tag other resource types in a Spot Fleet request because only the <code>spot-fleet-request</code> and <code>instance</code> resource types are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-requests.html">Spot Fleet requests</a> in the <i>Amazon EC2 User Guide</i>.</p> <important> <p>We strongly discourage using the RequestSpotFleet API because it is a legacy API with no planned investment. For options for requesting Spot Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-best-practices.html#which-spot-request-method-to-use">Which is the best Spot request method to use?</a> in the <i>Amazon EC2 User Guide</i>.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RequestSpotFleetResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RequestSpotFleet'), Version: z.literal('2016-11-15') }),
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
