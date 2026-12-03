import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SubnetIdSchema,
  CreateFleetResultSchema,
  SpotAllocationStrategySchema,
  SpotInstanceInterruptionBehaviorSchema,
  FleetOnDemandAllocationStrategySchema,
  CapacityReservationOptionsRequestSchema,
  DefaultTargetCapacityTypeSchema,
  TargetCapacityUnitTypeSchema,
  ImageIdSchema,
  InstanceTypeSchema,
  TagSchema,
  PlacementGroupNameSchema,
  PlacementGroupIdSchema,
  BareMetalSchema,
  BurstablePerformanceSchema,
  LocalStorageSchema,
  TenancySchema,
  AcceleratorManufacturerSchema,
  AcceleratorNameSchema,
  AcceleratorTypeSchema,
  AllowedInstanceTypeSchema,
  CpuManufacturerSchema,
  ExcludedInstanceTypeSchema,
  FleetLaunchTemplateSpecificationRequestSchema,
  FleetReplacementStrategySchema,
  InstanceGenerationSchema,
  ResourceTypeSchema,
  LocalStorageTypeSchema,
} from '../components'

export const actionCreateFleetHandler = new Hono()
  .get(
    '/#Action=CreateFleet',
    describeRoute({
      operationId: 'GET_CreateFleet',
      description:
        '<p>Launches an EC2 Fleet.</p> <p>You can create a single EC2 Fleet that includes multiple launch specifications that vary by instance type, AMI, Availability Zone, or subnet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet.html">EC2 Fleet</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateFleetResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string().exactOptional(),
        SpotOptions: z
          .object({
            AllocationStrategy: z
              .intersection(
                SpotAllocationStrategySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The strategy that determines how to allocate the target Spot Instance capacity across the Spot Instance pools specified by the EC2 Fleet launch configuration. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html">Allocation strategies for Spot Instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <dl> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>EC2 Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means that we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. EC2 Fleet then requests Spot Instances from the lowest priced of these pools.</p> </dd> <dt>capacity-optimized</dt> <dd> <p>EC2 Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means that we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>. Set a priority for each instance type by using the <code>Priority</code> parameter for <code>LaunchTemplateOverrides</code>. You can assign the same priority to different <code>LaunchTemplateOverrides</code>. EC2 implements the priorities on a best-effort basis, but optimizes for capacity first. <code>capacity-optimized-prioritized</code> is supported only if your EC2 Fleet uses a launch template. Note that if the On-Demand <code>AllocationStrategy</code> is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity.</p> </dd> <dt>diversified</dt> <dd> <p>EC2 Fleet requests instances from all of the Spot Instance pools that you specify.</p> </dd> <dt>lowest-price</dt> <dd> <p>EC2 Fleet requests instances from the lowest priced Spot Instance pool that has available capacity. If the lowest priced pool doesn\'t have available capacity, the Spot Instances come from the next lowest priced pool that has available capacity. If a pool runs out of capacity before fulfilling your desired capacity, EC2 Fleet will continue to fulfill your request by drawing from the next lowest priced pool. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. Because this strategy only considers instance price and not capacity availability, it might lead to high interruption rates.</p> </dd> </dl> <p>Default: <code>lowest-price</code> </p>',
                  }),
              )
              .exactOptional(),
            MaintenanceStrategies: z
              .intersection(
                z
                  .object({
                    CapacityRebalance: z
                      .intersection(
                        z
                          .object({
                            ReplacementStrategy: z
                              .intersection(
                                FleetReplacementStrategySchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>The replacement strategy to use. Only available for fleets of type <code>maintain</code>.</p> <p> <code>launch</code> - EC2 Fleet launches a replacement Spot Instance when a rebalance notification is emitted for an existing Spot Instance in the fleet. EC2 Fleet does not terminate the instances that receive a rebalance notification. You can terminate the old instances, or you can leave them running. You are charged for all instances while they are running. </p> <p> <code>launch-before-terminate</code> - EC2 Fleet launches a replacement Spot Instance when a rebalance notification is emitted for an existing Spot Instance in the fleet, and then, after a delay that you specify (in <code>TerminationDelay</code>), terminates the instances that received a rebalance notification.</p>',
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
                              'The Spot Instance replacement strategy to use when Amazon EC2 emits a rebalance notification signal that your Spot Instance is at an elevated risk of being interrupted. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-capacity-rebalance.html">Capacity rebalancing</a> in the <i>Amazon EC2 User Guide</i>.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              'The strategy to use when Amazon EC2 emits a signal that your Spot Instance is at an elevated risk of being interrupted.',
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
            InstanceInterruptionBehavior: z
              .intersection(
                SpotInstanceInterruptionBehaviorSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The behavior when a Spot Instance is interrupted.</p> <p>Default: <code>terminate</code> </p>',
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
                      '<p>The number of Spot pools across which to allocate your target Spot capacity. Supported only when Spot <code>AllocationStrategy</code> is set to <code>lowest-price</code>. EC2 Fleet selects the cheapest Spot pools and evenly allocates your target Spot capacity across the number of Spot pools that you specify.</p> <p>Note that EC2 Fleet attempts to draw Spot Instances from the number of pools that you specify on a best effort basis. If a pool runs out of Spot capacity before fulfilling your target capacity, EC2 Fleet will continue to fulfill your request by drawing from the next cheapest pool. To ensure that your target capacity is met, you might receive Spot Instances from more than the number of pools that you specified. Similarly, if most of the pools have no Spot capacity, you might receive your full target capacity from fewer than the number of pools that you specified.</p>',
                  }),
              )
              .exactOptional(),
            SingleInstanceType: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates that the fleet uses a single instance type to launch all Spot Instances in the fleet.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  }),
              )
              .exactOptional(),
            SingleAvailabilityZone: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates that the fleet launches all Spot Instances into a single Availability Zone.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  }),
              )
              .exactOptional(),
            MinTargetCapacity: z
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
                      '<p>The minimum target capacity for Spot Instances in the fleet. If the minimum target capacity is not reached, the fleet launches no instances.</p> <p>Supported only for fleets of type <code>instant</code>.</p> <p>At least one of the following must be specified: <code>SingleAvailabilityZone</code> | <code>SingleInstanceType</code> </p>',
                  }),
              )
              .exactOptional(),
            MaxTotalPrice: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The maximum amount per hour for Spot Instances that you're willing to pay. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes the configuration of Spot Instances in an EC2 Fleet request.',
          })
          .exactOptional(),
        OnDemandOptions: z
          .object({
            AllocationStrategy: z
              .intersection(
                FleetOnDemandAllocationStrategySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The strategy that determines the order of the launch template overrides to use in fulfilling On-Demand capacity.</p> <p> <code>lowest-price</code> - EC2 Fleet uses price to determine the order, launching the lowest price first.</p> <p> <code>prioritized</code> - EC2 Fleet uses the priority that you assigned to each launch template override, launching the highest priority first.</p> <p>Default: <code>lowest-price</code> </p>',
                  }),
              )
              .exactOptional(),
            CapacityReservationOptions: z
              .intersection(
                CapacityReservationOptionsRequestSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  }),
              )
              .exactOptional(),
            SingleInstanceType: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates that the fleet uses a single instance type to launch all On-Demand Instances in the fleet.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  }),
              )
              .exactOptional(),
            SingleAvailabilityZone: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates that the fleet launches all On-Demand Instances into a single Availability Zone.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  }),
              )
              .exactOptional(),
            MinTargetCapacity: z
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
                      '<p>The minimum target capacity for On-Demand Instances in the fleet. If the minimum target capacity is not reached, the fleet launches no instances.</p> <p>Supported only for fleets of type <code>instant</code>.</p> <p>At least one of the following must be specified: <code>SingleAvailabilityZone</code> | <code>SingleInstanceType</code> </p>',
                  }),
              )
              .exactOptional(),
            MaxTotalPrice: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The maximum amount per hour for On-Demand Instances that you're willing to pay.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes the configuration of On-Demand Instances in an EC2 Fleet.',
          })
          .exactOptional(),
        ExcessCapacityTerminationPolicy: z.enum(['no-termination', 'termination']).exactOptional(),
        LaunchTemplateConfigs: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.intersection(
                z
                  .object({
                    LaunchTemplateSpecification: z
                      .intersection(
                        FleetLaunchTemplateSpecificationRequestSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The launch template to use. You must specify either the launch template ID or launch template name in the request. ',
                          }),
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
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            "<p>The instance type.</p> <p> <code>mac1.metal</code> is not supported as a launch template override.</p> <note> <p>If you specify <code>InstanceType</code>, you can't specify <code>InstanceRequirements</code>.</p> </note>",
                                        }),
                                    )
                                    .exactOptional(),
                                  MaxPrice: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price. </p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>',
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
                                            'The IDs of the subnets in which to launch the instances. Separate multiple subnet IDs using commas (for example, <code>subnet-1234abcdeexample1, subnet-0987cdef6example2</code>). A request of type <code>instant</code> can have only one subnet ID.',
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
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number(),
                                      ),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>The priority for the launch template override. The highest priority is launched first.</p> <p>If the On-Demand <code>AllocationStrategy</code> is set to <code>prioritized</code>, EC2 Fleet uses priority to determine which launch template override to use first in fulfilling On-Demand capacity.</p> <p>If the Spot <code>AllocationStrategy</code> is set to <code>capacity-optimized-prioritized</code>, EC2 Fleet uses priority on a best-effort basis to determine which launch template override to use in fulfilling Spot capacity, but optimizes for capacity first.</p> <p>Valid values are whole numbers starting at <code>0</code>. The lower the number, the higher the priority. If no number is set, the launch template override has the lowest priority. You can set the same priority for different launch template overrides.</p>',
                                        }),
                                    )
                                    .exactOptional(),
                                  Placement: z
                                    .intersection(
                                      z
                                        .object({
                                          AvailabilityZone: z
                                            .intersection(
                                              StringSchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                                                }),
                                            )
                                            .exactOptional(),
                                          Affinity: z
                                            .intersection(
                                              StringSchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                                                }),
                                            )
                                            .exactOptional(),
                                          GroupName: z
                                            .intersection(
                                              PlacementGroupNameSchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    "The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.",
                                                }),
                                            )
                                            .exactOptional(),
                                          PartitionNumber: z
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
                                                    '<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                                                }),
                                            )
                                            .exactOptional(),
                                          HostId: z
                                            .intersection(
                                              StringSchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                                                }),
                                            )
                                            .exactOptional(),
                                          Tenancy: z
                                            .intersection(
                                              TenancySchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>',
                                                }),
                                            )
                                            .exactOptional(),
                                          SpreadDomain: z
                                            .intersection(
                                              StringSchema,
                                              z
                                                .any()
                                                .meta({ description: 'Reserved for future use.' }),
                                            )
                                            .exactOptional(),
                                          HostResourceGroupArn: z
                                            .intersection(
                                              StringSchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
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
                                                    "The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.",
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description: 'Describes the placement of an instance.',
                                        }),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The location where the instance launched, if applicable.',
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
                                                        'The minimum number of vCPUs. To specify no minimum limit, specify <code>0</code>.',
                                                    }),
                                                ),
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
                                                          'The maximum number of vCPUs. To specify no maximum limit, omit this parameter.',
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
                                          ),
                                          MemoryMiB: z.intersection(
                                            z
                                              .object({
                                                Min: z.intersection(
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
                                                        'The minimum amount of memory, in MiB. To specify no minimum limit, specify <code>0</code>.',
                                                    }),
                                                ),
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
                                                          'The maximum amount of memory, in MiB. To specify no maximum limit, omit this parameter.',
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
                                          ),
                                          CpuManufacturers: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(
                                                  z.intersection(CpuManufacturerSchema, z.any()),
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
                                                            'The minimum amount of memory per vCPU, in GiB. To specify no minimum limit, omit this parameter.',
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
                                                    "<p>The instance types to exclude.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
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
                                                  z.intersection(InstanceGenerationSchema, z.any()),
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
                                                    '<p>The price protection threshold for Spot Instance. This is the maximum you’ll pay for an Spot Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>100</code> </p>',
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
                                                            'The minimum number of network interfaces. To specify no minimum limit, omit this parameter.',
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
                                                            'The maximum number of network interfaces. To specify no maximum limit, omit this parameter.',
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
                                                  z.intersection(LocalStorageTypeSchema, z.any()),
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
                                                            'The minimum amount of total local storage, in GB. To specify no minimum limit, omit this parameter.',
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
                                                            'The minimum baseline bandwidth, in Mbps. To specify no minimum limit, omit this parameter.',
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
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(
                                                  z.intersection(AcceleratorTypeSchema, z.any()),
                                                ),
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
                                                            'The minimum number of accelerators. To specify no minimum limit, omit this parameter.',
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
                                                  z.intersection(AcceleratorNameSchema, z.any()),
                                                ),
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
                                                            'The minimum amount of accelerator memory, in MiB. To specify no minimum limit, omit this parameter.',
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
                                                            'The minimum amount of network bandwidth, in Gbps. To specify no minimum limit, omit this parameter.',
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
                                            "<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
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
                                            'The ID of the AMI. An AMI is required to launch an instance. The AMI ID must be specified here or in the launch template.',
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
                              '<p>Any parameters that you specify override the same parameters in the launch template.</p> <p>For fleets of type <code>request</code> and <code>maintain</code>, a maximum of 300 items is allowed across all launch templates.</p>',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a launch template and overrides.' }),
                z.any(),
              ),
            )
            .min(0)
            .max(50),
        ),
        TargetCapacitySpecification: z
          .object({
            TotalTargetCapacity: z.intersection(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z
                .any()
                .meta({
                  description:
                    'The number of units to request, filled using <code>DefaultTargetCapacityType</code>.',
                }),
            ),
            OnDemandTargetCapacity: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.any().meta({ description: 'The number of On-Demand units to request.' }),
              )
              .exactOptional(),
            SpotTargetCapacity: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.any().meta({ description: 'The number of Spot units to request.' }),
              )
              .exactOptional(),
            DefaultTargetCapacityType: z
              .intersection(
                DefaultTargetCapacityTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default <code>TotalTargetCapacity</code>, which is either <code>Spot</code> or <code>On-Demand</code>.',
                  }),
              )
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
          })
          .meta({
            description:
              '<p>The number of units to request. You can choose to set the target capacity as the number of instances. Or you can set the target capacity to a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.</p> <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance <code>MaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you\'re willing to pay. When the maximum amount you\'re willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptionsRequest">OnDemandOptionsRequest</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptionsRequest">SpotOptionsRequest</a>.</p>',
          }),
        TerminateInstancesWithExpiration: z.stringbool().exactOptional(),
        Type: z.enum(['request', 'maintain', 'instant']).exactOptional(),
        ValidFrom: z.iso.datetime({ offset: true }).exactOptional(),
        ValidUntil: z.iso.datetime({ offset: true }).exactOptional(),
        ReplaceUnhealthyInstances: z.stringbool().exactOptional(),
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
        Context: z.string().exactOptional(),
        Action: z.literal('CreateFleet'),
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
    '/#Action=CreateFleet',
    describeRoute({
      operationId: 'POST_CreateFleet',
      description:
        '<p>Launches an EC2 Fleet.</p> <p>You can create a single EC2 Fleet that includes multiple launch specifications that vary by instance type, AMI, Availability Zone, or subnet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet.html">EC2 Fleet</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateFleetResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateFleet'), Version: z.literal('2016-11-15') }),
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
