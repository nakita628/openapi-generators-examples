import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceContentionFaultSchema,
  XmlStringMaxLen255Schema,
  LimitExceededFaultSchema,
  XmlStringSchema,
  StartInstanceRefreshAnswerSchema,
  LaunchTemplateSpecificationSchema,
  ScaleInProtectedInstancesSchema,
  StandbyInstancesSchema,
  InstanceRefreshInProgressFaultSchema,
  AcceleratorManufacturerSchema,
  AcceleratorNameSchema,
  AcceleratorTypeSchema,
  AllowedInstanceTypeSchema,
  XmlStringMaxLen32Schema,
  BareMetalSchema,
  BurstablePerformanceSchema,
  CpuManufacturerSchema,
  ExcludedInstanceSchema,
  InstanceGenerationSchema,
  LocalStorageSchema,
  MixedInstanceSpotPriceSchema,
  LocalStorageTypeSchema,
} from '../components'

export const actionStartInstanceRefreshHandler = new Hono()
  .get(
    '/#Action=StartInstanceRefresh',
    describeRoute({
      operationId: 'GET_StartInstanceRefresh',
      description:
        '<p>Starts an instance refresh. During an instance refresh, Amazon EC2 Auto Scaling performs a rolling update of instances in an Auto Scaling group. Instances are terminated first and then replaced, which temporarily reduces the capacity available within your Auto Scaling group.</p> <p>This operation is part of the <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html">instance refresh feature</a> in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group. This feature is helpful, for example, when you have a new AMI or a new user data script. You just need to create a new launch template that specifies the new AMI or user data script. Then start an instance refresh to immediately begin the process of updating instances in the group. </p> <p>If successful, the request\'s response contains a unique ID that you can use to track the progress of the instance refresh. To query its status, call the <a>DescribeInstanceRefreshes</a> API. To describe the instance refreshes that have already run, call the <a>DescribeInstanceRefreshes</a> API. To cancel an instance refresh that is in progress, use the <a>CancelInstanceRefresh</a> API. </p> <p>An instance refresh might fail for several reasons, such as EC2 launch failures, misconfigured health checks, or not ignoring or allowing the termination of instances that are in <code>Standby</code> state or protected from scale in. You can monitor for failed EC2 launches using the scaling activities. To find the scaling activities, call the <a>DescribeScalingActivities</a> API.</p> <p>If you enable auto rollback, your Auto Scaling group will be rolled back automatically when the instance refresh fails. You can enable this feature before starting an instance refresh by specifying the <code>AutoRollback</code> property in the instance refresh preferences. Otherwise, to roll back an instance refresh before it finishes, use the <a>RollbackInstanceRefresh</a> API. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartInstanceRefreshAnswerSchema) } },
        },
        '480': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '482': {
          description: 'InstanceRefreshInProgressFault',
          content: { 'text/xml': { schema: resolver(InstanceRefreshInProgressFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Strategy: v.optional(v.literal('Rolling')),
        DesiredConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LaunchTemplate: v.intersect([
                  LaunchTemplateSpecificationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
                    ),
                  ),
                ]),
                MixedInstancesPolicy: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        LaunchTemplate: v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                LaunchTemplateSpecification: v.intersect([
                                  LaunchTemplateSpecificationSchema,
                                  v.pipe(v.any(), v.description('The launch template.')),
                                ]),
                                Overrides: v.intersect([
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            InstanceType: v.intersect([
                                              XmlStringMaxLen255Schema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                                                ),
                                              ),
                                            ]),
                                            WeightedCapacity: v.intersect([
                                              XmlStringMaxLen32Schema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                                                ),
                                              ),
                                            ]),
                                            LaunchTemplateSpecification: v.intersect([
                                              LaunchTemplateSpecificationSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                                                ),
                                              ),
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
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The minimum number of vCPUs.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Max: v.optional(
                                                          v.intersect([
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                              v.metadata({
                                                                type: 'integer',
                                                                minimum: 0,
                                                              }),
                                                              v.transform((input) => Number(input)),
                                                              v.number(),
                                                              v.safeInteger(),
                                                              v.minValue(0),
                                                            ),
                                                            v.pipe(
                                                              v.any(),
                                                              v.description(
                                                                'The maximum number of vCPUs.',
                                                              ),
                                                            ),
                                                          ]),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        'The minimum and maximum number of vCPUs for an instance type.',
                                                      ),
                                                    ),
                                                  ]),
                                                  MemoryMiB: v.intersect([
                                                    v.pipe(
                                                      v.object({
                                                        Min: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The memory minimum in MiB.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Max: v.optional(
                                                          v.intersect([
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                              v.metadata({
                                                                type: 'integer',
                                                                minimum: 0,
                                                              }),
                                                              v.transform((input) => Number(input)),
                                                              v.number(),
                                                              v.safeInteger(),
                                                              v.minValue(0),
                                                            ),
                                                            v.pipe(
                                                              v.any(),
                                                              v.description(
                                                                'The memory maximum in MiB.',
                                                              ),
                                                            ),
                                                          ]),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        'The minimum and maximum instance memory size for an instance type, in MiB.',
                                                      ),
                                                    ),
                                                  ]),
                                                  CpuManufacturers: v.optional(
                                                    v.intersect([
                                                      v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(CpuManufacturerSchema),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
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
                                                                v.regex(
                                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                                ),
                                                                v.metadata({
                                                                  type: 'number',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.finite(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The memory minimum in GiB.',
                                                                ),
                                                              ),
                                                            ]),
                                                            Max: v.intersect([
                                                              v.pipe(
                                                                v.string(),
                                                                v.regex(
                                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                                ),
                                                                v.metadata({
                                                                  type: 'number',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.finite(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The memory maximum in GiB.',
                                                                ),
                                                              ),
                                                            ]),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                        ),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                  ExcludedInstanceTypes: v.optional(
                                                    v.intersect([
                                                      v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(ExcludedInstanceSchema),
                                                        v.maxLength(400),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                  InstanceGenerations: v.optional(
                                                    v.intersect([
                                                      v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(InstanceGenerationSchema),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                  SpotMaxPricePercentageOverLowestPrice: v.optional(
                                                    v.intersect([
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({ type: 'integer', minimum: 0 }),
                                                        v.transform((input) => Number(input)),
                                                        v.number(),
                                                        v.safeInteger(),
                                                        v.minValue(0),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                  OnDemandMaxPricePercentageOverLowestPrice:
                                                    v.optional(
                                                      v.intersect([
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                          v.metadata({
                                                            type: 'integer',
                                                            minimum: 0,
                                                          }),
                                                          v.transform((input) => Number(input)),
                                                          v.number(),
                                                          v.safeInteger(),
                                                          v.minValue(0),
                                                        ),
                                                        v.pipe(
                                                          v.any(),
                                                          v.description(
                                                            '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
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
                                                          '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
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
                                                          '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                  RequireHibernateSupport: v.optional(
                                                    v.intersect([
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                        ),
                                                        v.transform((input) =>
                                                          /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                            input,
                                                          ),
                                                        ),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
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
                                                                v.metadata({
                                                                  type: 'integer',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.safeInteger(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The minimum number of network interfaces.',
                                                                ),
                                                              ),
                                                            ]),
                                                            Max: v.intersect([
                                                              v.pipe(
                                                                v.string(),
                                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                                v.metadata({
                                                                  type: 'integer',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.safeInteger(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The maximum number of network interfaces.',
                                                                ),
                                                              ),
                                                            ]),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                        ),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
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
                                                          '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                  LocalStorageTypes: v.optional(
                                                    v.intersect([
                                                      v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(LocalStorageTypeSchema),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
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
                                                                v.regex(
                                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                                ),
                                                                v.metadata({
                                                                  type: 'number',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.finite(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The storage minimum in GB.',
                                                                ),
                                                              ),
                                                            ]),
                                                            Max: v.intersect([
                                                              v.pipe(
                                                                v.string(),
                                                                v.regex(
                                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                                ),
                                                                v.metadata({
                                                                  type: 'number',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.finite(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The storage maximum in GB.',
                                                                ),
                                                              ),
                                                            ]),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                        ),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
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
                                                                v.metadata({
                                                                  type: 'integer',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.safeInteger(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The minimum value in Mbps.',
                                                                ),
                                                              ),
                                                            ]),
                                                            Max: v.intersect([
                                                              v.pipe(
                                                                v.string(),
                                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                                v.metadata({
                                                                  type: 'integer',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.safeInteger(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The maximum value in Mbps.',
                                                                ),
                                                              ),
                                                            ]),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                        ),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                  AcceleratorTypes: v.optional(
                                                    v.intersect([
                                                      v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(AcceleratorTypeSchema),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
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
                                                                v.metadata({
                                                                  type: 'integer',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.safeInteger(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description('The minimum value.'),
                                                              ),
                                                            ]),
                                                            Max: v.intersect([
                                                              v.pipe(
                                                                v.string(),
                                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                                v.metadata({
                                                                  type: 'integer',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.safeInteger(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description('The maximum value.'),
                                                              ),
                                                            ]),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                        ),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                  AcceleratorManufacturers: v.optional(
                                                    v.intersect([
                                                      v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(AcceleratorManufacturerSchema),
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
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(AcceleratorNameSchema),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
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
                                                                v.metadata({
                                                                  type: 'integer',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.safeInteger(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The memory minimum in MiB.',
                                                                ),
                                                              ),
                                                            ]),
                                                            Max: v.intersect([
                                                              v.pipe(
                                                                v.string(),
                                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                                v.metadata({
                                                                  type: 'integer',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.safeInteger(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The memory maximum in MiB.',
                                                                ),
                                                              ),
                                                            ]),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                        ),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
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
                                                                v.regex(
                                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                                ),
                                                                v.metadata({
                                                                  type: 'number',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.finite(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                                                ),
                                                              ),
                                                            ]),
                                                            Max: v.intersect([
                                                              v.pipe(
                                                                v.string(),
                                                                v.regex(
                                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                                ),
                                                                v.metadata({
                                                                  type: 'number',
                                                                  minimum: 0,
                                                                }),
                                                                v.transform((input) =>
                                                                  Number(input),
                                                                ),
                                                                v.number(),
                                                                v.finite(),
                                                                v.minValue(0),
                                                              ),
                                                              v.pipe(
                                                                v.any(),
                                                                v.description(
                                                                  'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                                                ),
                                                              ),
                                                            ]),
                                                          }),
                                                        ),
                                                        v.description(
                                                          '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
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
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(AllowedInstanceTypeSchema),
                                                        v.maxLength(400),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                }),
                                                v.description(
                                                  '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                                                ),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                                ),
                                              ),
                                            ]),
                                          }),
                                        ),
                                        v.description(
                                          "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                                        ),
                                      ),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'Any properties that you specify override the same properties in the launch template.',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
                            ),
                          ),
                        ]),
                        InstancesDistribution: v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                OnDemandAllocationStrategy: v.intersect([
                                  XmlStringSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                                    ),
                                  ),
                                ]),
                                OnDemandBaseCapacity: v.intersect([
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
                                      "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                                    ),
                                  ),
                                ]),
                                OnDemandPercentageAboveBaseCapacity: v.intersect([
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
                                      '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                                    ),
                                  ),
                                ]),
                                SpotAllocationStrategy: v.intersect([
                                  XmlStringSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                                    ),
                                  ),
                                ]),
                                SpotInstancePools: v.intersect([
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
                                      '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                                    ),
                                  ),
                                ]),
                                SpotMaxPrice: v.intersect([
                                  MixedInstanceSpotPriceSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
                            ),
                          ),
                          v.pipe(v.any(), v.description('The instances distribution.')),
                        ]),
                      }),
                    ),
                    v.description(
                      '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
            ),
          ),
        ),
        Preferences: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinHealthyPercentage: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                    v.maxValue(100),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
                    ),
                  ),
                ]),
                InstanceWarmup: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
                    ),
                  ),
                ]),
                CheckpointPercentages: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                        v.maxValue(100),
                      ),
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                    ),
                  ),
                ]),
                CheckpointDelay: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0, maximum: 172800 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                    v.maxValue(172800),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
                    ),
                  ),
                ]),
                SkipMatching: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                    ),
                  ),
                ]),
                AutoRollback: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ScaleInProtectedInstances: v.intersect([
                  ScaleInProtectedInstancesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
                    ),
                  ),
                ]),
                StandbyInstances: v.intersect([
                  StandbyInstancesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
                    ),
                  ),
                ]),
                AlarmSpecification: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        Alarms: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(XmlStringMaxLen255Schema),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify up to 10 alarms.',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      'Specifies the CloudWatch alarm specification to use in an instance refresh.',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the preferences for an instance refresh.'),
          ),
        ),
        Action: v.literal('StartInstanceRefresh'),
        Version: v.literal('2011-01-01'),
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
    '/#Action=StartInstanceRefresh',
    describeRoute({
      operationId: 'POST_StartInstanceRefresh',
      description:
        '<p>Starts an instance refresh. During an instance refresh, Amazon EC2 Auto Scaling performs a rolling update of instances in an Auto Scaling group. Instances are terminated first and then replaced, which temporarily reduces the capacity available within your Auto Scaling group.</p> <p>This operation is part of the <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html">instance refresh feature</a> in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group. This feature is helpful, for example, when you have a new AMI or a new user data script. You just need to create a new launch template that specifies the new AMI or user data script. Then start an instance refresh to immediately begin the process of updating instances in the group. </p> <p>If successful, the request\'s response contains a unique ID that you can use to track the progress of the instance refresh. To query its status, call the <a>DescribeInstanceRefreshes</a> API. To describe the instance refreshes that have already run, call the <a>DescribeInstanceRefreshes</a> API. To cancel an instance refresh that is in progress, use the <a>CancelInstanceRefresh</a> API. </p> <p>An instance refresh might fail for several reasons, such as EC2 launch failures, misconfigured health checks, or not ignoring or allowing the termination of instances that are in <code>Standby</code> state or protected from scale in. You can monitor for failed EC2 launches using the scaling activities. To find the scaling activities, call the <a>DescribeScalingActivities</a> API.</p> <p>If you enable auto rollback, your Auto Scaling group will be rolled back automatically when the instance refresh fails. You can enable this feature before starting an instance refresh by specifying the <code>AutoRollback</code> property in the instance refresh preferences. Otherwise, to roll back an instance refresh before it finishes, use the <a>RollbackInstanceRefresh</a> API. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartInstanceRefreshAnswerSchema) } },
        },
        '480': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '482': {
          description: 'InstanceRefreshInProgressFault',
          content: { 'text/xml': { schema: resolver(InstanceRefreshInProgressFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('StartInstanceRefresh'), Version: v.literal('2011-01-01') }),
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
