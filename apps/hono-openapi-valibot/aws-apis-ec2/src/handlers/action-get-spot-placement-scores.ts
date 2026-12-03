import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  ArchitectureTypeSchema,
  VirtualizationTypeSchema,
  BareMetalSchema,
  BurstablePerformanceSchema,
  LocalStorageSchema,
  GetSpotPlacementScoresResultSchema,
  AcceleratorManufacturerSchema,
  AcceleratorNameSchema,
  AcceleratorTypeSchema,
  AllowedInstanceTypeSchema,
  CpuManufacturerSchema,
  ExcludedInstanceTypeSchema,
  InstanceGenerationSchema,
  LocalStorageTypeSchema,
} from '../components'

export const actionGetSpotPlacementScoresHandler = new Hono()
  .get(
    '/#Action=GetSpotPlacementScores',
    describeRoute({
      operationId: 'GET_GetSpotPlacementScores',
      description:
        '<p>Calculates the Spot placement score for a Region or Availability Zone based on the specified target capacity and compute requirements.</p> <p>You can specify your compute requirements either by using <code>InstanceRequirementsWithMetadata</code> and letting Amazon EC2 choose the optimal instance types to fulfill your Spot request, or you can specify the instance types by using <code>InstanceTypes</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the Amazon EC2 User Guide.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetSpotPlacementScoresResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        InstanceType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
            v.minLength(0),
            v.maxLength(1000),
          ),
        ),
        TargetCapacity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2000000000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2000000000),
        ),
        TargetCapacityUnitType: v.optional(v.picklist(['vcpu', 'memory-mib', 'units'])),
        SingleAvailabilityZone: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        RegionName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
            v.minLength(0),
            v.maxLength(10),
          ),
        ),
        InstanceRequirementsWithMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ArchitectureTypes: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([ArchitectureTypeSchema, v.any()])),
                    v.minLength(0),
                    v.maxLength(3),
                  ),
                  v.pipe(v.any(), v.description('The architecture type.')),
                ]),
                VirtualizationTypes: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([VirtualizationTypeSchema, v.any()])),
                    v.minLength(0),
                    v.maxLength(2),
                  ),
                  v.pipe(v.any(), v.description('The virtualization type.')),
                ]),
                InstanceRequirements: v.intersect([
                  v.pipe(
                    v.object({
                      VCpuCount: v.intersect([
                        v.pipe(
                          v.object({
                            Min: v.intersect([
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
                                  'The minimum number of vCPUs. To specify no minimum limit, specify <code>0</code>.',
                                ),
                              ),
                            ]),
                            Max: v.optional(
                              v.intersect([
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
                                    'The maximum number of vCPUs. To specify no maximum limit, omit this parameter.',
                                  ),
                                ),
                              ]),
                            ),
                          }),
                          v.description('The minimum and maximum number of vCPUs.'),
                        ),
                        v.pipe(v.any(), v.description('The minimum and maximum number of vCPUs.')),
                      ]),
                      MemoryMiB: v.intersect([
                        v.pipe(
                          v.object({
                            Min: v.intersect([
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
                                  'The minimum amount of memory, in MiB. To specify no minimum limit, specify <code>0</code>.',
                                ),
                              ),
                            ]),
                            Max: v.optional(
                              v.intersect([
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
                                    'The maximum amount of memory, in MiB. To specify no maximum limit, omit this parameter.',
                                  ),
                                ),
                              ]),
                            ),
                          }),
                          v.description('The minimum and maximum amount of memory, in MiB.'),
                        ),
                        v.pipe(
                          v.any(),
                          v.description('The minimum and maximum amount of memory, in MiB.'),
                        ),
                      ]),
                      CpuManufacturers: v.optional(
                        v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([CpuManufacturerSchema, v.any()])),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              "<p>The CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU manufacturer with the CPU architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template.</p> </note> <p>Default: Any manufacturer</p>",
                            ),
                          ),
                        ]),
                      ),
                      MemoryGiBPerVCpu: v.optional(
                        v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Min: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'The minimum amount of memory per vCPU, in GiB. To specify no minimum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                                Max: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'The maximum amount of memory per vCPU, in GiB. To specify no maximum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'The minimum and maximum amount of memory per vCPU, in GiB.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The minimum and maximum amount of memory per vCPU, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                            ),
                          ),
                        ]),
                      ),
                      ExcludedInstanceTypes: v.optional(
                        v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([ExcludedInstanceTypeSchema, v.any()])),
                            v.minLength(0),
                            v.maxLength(400),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              "<p>The instance types to exclude.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                            ),
                          ),
                        ]),
                      ),
                      InstanceGenerations: v.optional(
                        v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([InstanceGenerationSchema, v.any()])),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>Indicates whether current or previous generation instance types are included. The current generation instance types are recommended for use. Current generation instance types are typically the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>For current generation instance types, specify <code>current</code>.</p> <p>For previous generation instance types, specify <code>previous</code>.</p> <p>Default: Current and previous generation instance types</p>',
                            ),
                          ),
                        ]),
                      ),
                      SpotMaxPricePercentageOverLowestPrice: v.optional(
                        v.intersect([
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
                              '<p>The price protection threshold for Spot Instance. This is the maximum you’ll pay for an Spot Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>100</code> </p>',
                            ),
                          ),
                        ]),
                      ),
                      OnDemandMaxPricePercentageOverLowestPrice: v.optional(
                        v.intersect([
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
                              '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>20</code> </p>',
                            ),
                          ),
                        ]),
                      ),
                      BareMetal: v.optional(
                        v.intersect([
                          BareMetalSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>Indicates whether bare metal instance types must be included, excluded, or required.</p> <ul> <li> <p>To include bare metal instance types, specify <code>included</code>.</p> </li> <li> <p>To require only bare metal instance types, specify <code>required</code>.</p> </li> <li> <p>To exclude bare metal instance types, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>excluded</code> </p>',
                            ),
                          ),
                        ]),
                      ),
                      BurstablePerformance: v.optional(
                        v.intersect([
                          BurstablePerformanceSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>Indicates whether burstable performance T instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a>.</p> <ul> <li> <p>To include burstable performance instance types, specify <code>included</code>.</p> </li> <li> <p>To require only burstable performance instance types, specify <code>required</code>.</p> </li> <li> <p>To exclude burstable performance instance types, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>excluded</code> </p>',
                            ),
                          ),
                        ]),
                      ),
                      RequireHibernateSupport: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>Indicates whether instance types must support hibernation for On-Demand Instances.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a>.</p> <p>Default: <code>false</code> </p>',
                            ),
                          ),
                        ]),
                      ),
                      NetworkInterfaceCount: v.optional(
                        v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Min: v.intersect([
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
                                      'The minimum number of network interfaces. To specify no minimum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                                Max: v.intersect([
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
                                      'The maximum number of network interfaces. To specify no maximum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description('The minimum and maximum number of network interfaces.'),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The minimum and maximum number of network interfaces.</p> <p>Default: No minimum or maximum limits</p>',
                            ),
                          ),
                        ]),
                      ),
                      LocalStorage: v.optional(
                        v.intersect([
                          LocalStorageSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p>To include instance types with instance store volumes, specify <code>included</code>.</p> </li> <li> <p>To require only instance types with instance store volumes, specify <code>required</code>.</p> </li> <li> <p>To exclude instance types with instance store volumes, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>included</code> </p>',
                            ),
                          ),
                        ]),
                      ),
                      LocalStorageTypes: v.optional(
                        v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([LocalStorageTypeSchema, v.any()])),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: <code>hdd</code> and <code>ssd</code> </p>',
                            ),
                          ),
                        ]),
                      ),
                      TotalLocalStorageGB: v.optional(
                        v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Min: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'The minimum amount of total local storage, in GB. To specify no minimum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                                Max: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'The maximum amount of total local storage, in GB. To specify no maximum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'The minimum and maximum amount of total local storage, in GB.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The minimum and maximum amount of total local storage, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                            ),
                          ),
                        ]),
                      ),
                      BaselineEbsBandwidthMbps: v.optional(
                        v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Min: v.intersect([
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
                                      'The minimum baseline bandwidth, in Mbps. To specify no minimum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                                Max: v.intersect([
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
                                      'The maximum baseline bandwidth, in Mbps. To specify no maximum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>Default: No minimum or maximum limits</p>',
                            ),
                          ),
                        ]),
                      ),
                      AcceleratorTypes: v.optional(
                        v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([AcceleratorTypeSchema, v.any()])),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The accelerator types that must be on the instance type.</p> <ul> <li> <p>To include instance types with GPU hardware, specify <code>gpu</code>.</p> </li> <li> <p>To include instance types with FPGA hardware, specify <code>fpga</code>.</p> </li> <li> <p>To include instance types with inference hardware, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                            ),
                          ),
                        ]),
                      ),
                      AcceleratorCount: v.optional(
                        v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Min: v.intersect([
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
                                      'The minimum number of accelerators. To specify no minimum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                                Max: v.intersect([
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
                                      'The maximum number of accelerators. To specify no maximum limit, omit this parameter. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                            ),
                          ),
                        ]),
                      ),
                      AcceleratorManufacturers: v.optional(
                        v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([AcceleratorManufacturerSchema, v.any()])),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                            ),
                          ),
                        ]),
                      ),
                      AcceleratorNames: v.optional(
                        v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([AcceleratorNameSchema, v.any()])),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The accelerators that must be on the instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code> vu9p</code>.</p> </li> <li> <p>For instance types with Amazon Web Services Inferentia chips, specify <code>inferentia</code>.</p> </li> <li> <p>For instance types with NVIDIA GRID K520 GPUs, specify <code>k520</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                            ),
                          ),
                        ]),
                      ),
                      AcceleratorTotalMemoryMiB: v.optional(
                        v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Min: v.intersect([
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
                                      'The minimum amount of accelerator memory, in MiB. To specify no minimum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                                Max: v.intersect([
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
                                      'The maximum amount of accelerator memory, in MiB. To specify no maximum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'The minimum and maximum amount of total accelerator memory, in MiB.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The minimum and maximum amount of total accelerator memory, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                            ),
                          ),
                        ]),
                      ),
                      NetworkBandwidthGbps: v.optional(
                        v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Min: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'The minimum amount of network bandwidth, in Gbps. To specify no minimum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                                Max: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'The maximum amount of network bandwidth, in Gbps. To specify no maximum limit, omit this parameter.',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                            ),
                          ),
                        ]),
                      ),
                      AllowedInstanceTypes: v.optional(
                        v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.intersect([AllowedInstanceTypeSchema, v.any()])),
                            v.minLength(0),
                            v.maxLength(400),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                            ),
                          ),
                        ]),
                      ),
                    }),
                    v.description(
                      '<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <p>If you specify <code>InstanceRequirementsWithMetadataRequest</code>, you can't specify <code>InstanceTypes</code>.</p>",
            ),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 10, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(10),
            v.maxValue(1000),
          ),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetSpotPlacementScores'),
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
    '/#Action=GetSpotPlacementScores',
    describeRoute({
      operationId: 'POST_GetSpotPlacementScores',
      description:
        '<p>Calculates the Spot placement score for a Region or Availability Zone based on the specified target capacity and compute requirements.</p> <p>You can specify your compute requirements either by using <code>InstanceRequirementsWithMetadata</code> and letting Amazon EC2 choose the optimal instance types to fulfill your Spot request, or you can specify the instance types by using <code>InstanceTypes</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the Amazon EC2 User Guide.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetSpotPlacementScoresResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetSpotPlacementScores'),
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
