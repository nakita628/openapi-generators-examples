import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceContentionFaultSchema,
  ServiceLinkedRoleFailureSchema,
  XmlStringMaxLen511Schema,
  XmlStringMaxLen255Schema,
  TrafficSourceIdentifierSchema,
  AlreadyExistsFaultSchema,
  LimitExceededFaultSchema,
  LaunchTemplateNameSchema,
  XmlStringMaxLen1600Schema,
  XmlStringSchema,
  AsciiStringMaxLen255Schema,
  LaunchTemplateSpecificationSchema,
  AcceleratorManufacturersSchema,
  AcceleratorNamesSchema,
  AcceleratorTypesSchema,
  XmlStringMaxLen1023Schema,
  AllowedInstanceTypesSchema,
  XmlStringMaxLen32Schema,
  BareMetalSchema,
  BurstablePerformanceSchema,
  LifecycleActionResultSchema,
  CpuManufacturersSchema,
  ExcludedInstanceTypesSchema,
  InstanceGenerationsSchema,
  LocalStorageSchema,
  LocalStorageTypesSchema,
  MixedInstanceSpotPriceSchema,
  LifecycleTransitionSchema,
  NotificationTargetResourceNameSchema,
  TagKeySchema,
  TagValueSchema,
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

export const actionCreateAutoScalingGroupHandler = new Hono()
  .get(
    '/#Action=CreateAutoScalingGroup',
    describeRoute({
      operationId: 'GET_CreateAutoScalingGroup',
      description:
        '<p> <b>We strongly recommend using a launch template when calling this operation to ensure full functionality for Amazon EC2 Auto Scaling and Amazon EC2.</b> </p> <p>Creates an Auto Scaling group with the specified name and attributes. </p> <p>If you exceed your maximum limit of Auto Scaling groups, the call fails. To query this limit, call the <a>DescribeAccountLimits</a> API. For information about updating this limit, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For introductory exercises for creating an Auto Scaling group, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/GettingStartedTutorial.html">Getting started with Amazon EC2 Auto Scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-register-lbs-with-asg.html">Tutorial: Set up a scaled and load-balanced application</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroup.html">Auto Scaling groups</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Every Auto Scaling group has three size properties (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'AlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '482': {
          description: 'ResourceContentionFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceContentionFaultSchema)) },
          },
        },
        '483': {
          description: 'ServiceLinkedRoleFailure',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceLinkedRoleFailureSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AutoScalingGroupName: Type.String({ minLength: 1, maxLength: 255 }),
          LaunchConfigurationName: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          LaunchTemplate: Type.Optional(
            Type.Object(
              {
                LaunchTemplateId: Type.Optional(
                  Type.Intersect([
                    XmlStringMaxLen255Schema,
                    Type.Any({
                      description:
                        '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                    }),
                  ]),
                ),
                LaunchTemplateName: Type.Optional(
                  Type.Intersect([
                    LaunchTemplateNameSchema,
                    Type.Any({
                      description:
                        '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                    }),
                  ]),
                ),
                Version: Type.Optional(
                  Type.Intersect([
                    XmlStringMaxLen255Schema,
                    Type.Any({
                      description:
                        'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
              },
            ),
          ),
          MixedInstancesPolicy: Type.Optional(
            Type.Object(
              {
                LaunchTemplate: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        LaunchTemplateSpecification: Type.Optional(
                          Type.Intersect([
                            LaunchTemplateSpecificationSchema,
                            Type.Any({ description: 'The launch template.' }),
                          ]),
                        ),
                        Overrides: Type.Optional(
                          Type.Intersect([
                            Type.Array(
                              Type.Object(
                                {
                                  InstanceType: Type.Optional(
                                    Type.Intersect([
                                      XmlStringMaxLen255Schema,
                                      Type.Any({
                                        description:
                                          '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                                      }),
                                    ]),
                                  ),
                                  WeightedCapacity: Type.Optional(
                                    Type.Intersect([
                                      XmlStringMaxLen32Schema,
                                      Type.Any({
                                        description:
                                          '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                                      }),
                                    ]),
                                  ),
                                  LaunchTemplateSpecification: Type.Optional(
                                    Type.Intersect([
                                      LaunchTemplateSpecificationSchema,
                                      Type.Any({
                                        description:
                                          '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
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
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                  )
                                                    .Decode((value) => Number(value))
                                                    .Encode((value) => String(value)),
                                                  Type.Any({
                                                    description: 'The minimum number of vCPUs.',
                                                  }),
                                                ]),
                                                Max: Type.Optional(
                                                  Type.Intersect([
                                                    Codec(
                                                      Type.Refine(
                                                        Type.Refine(
                                                          Type.String({
                                                            pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          }),
                                                          (value) =>
                                                            Number.isSafeInteger(Number(value)),
                                                          () => 'must be a safe integer',
                                                        ),
                                                        (value) => Number(value) >= 0,
                                                        () => 'must be >= 0',
                                                      ),
                                                    )
                                                      .Decode((value) => Number(value))
                                                      .Encode((value) => String(value)),
                                                    Type.Any({
                                                      description: 'The maximum number of vCPUs.',
                                                    }),
                                                  ]),
                                                ),
                                              },
                                              {
                                                description:
                                                  'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                              },
                                            ),
                                            Type.Any({
                                              description:
                                                'The minimum and maximum number of vCPUs for an instance type.',
                                            }),
                                          ]),
                                          MemoryMiB: Type.Intersect([
                                            Type.Object(
                                              {
                                                Min: Type.Intersect([
                                                  Codec(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                  )
                                                    .Decode((value) => Number(value))
                                                    .Encode((value) => String(value)),
                                                  Type.Any({
                                                    description: 'The memory minimum in MiB.',
                                                  }),
                                                ]),
                                                Max: Type.Optional(
                                                  Type.Intersect([
                                                    Codec(
                                                      Type.Refine(
                                                        Type.Refine(
                                                          Type.String({
                                                            pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          }),
                                                          (value) =>
                                                            Number.isSafeInteger(Number(value)),
                                                          () => 'must be a safe integer',
                                                        ),
                                                        (value) => Number(value) >= 0,
                                                        () => 'must be >= 0',
                                                      ),
                                                    )
                                                      .Decode((value) => Number(value))
                                                      .Encode((value) => String(value)),
                                                    Type.Any({
                                                      description: 'The memory maximum in MiB.',
                                                    }),
                                                  ]),
                                                ),
                                              },
                                              {
                                                description:
                                                  'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                              },
                                            ),
                                            Type.Any({
                                              description:
                                                'The minimum and maximum instance memory size for an instance type, in MiB.',
                                            }),
                                          ]),
                                          CpuManufacturers: Type.Optional(
                                            Type.Intersect([
                                              CpuManufacturersSchema,
                                              Type.Any({
                                                description:
                                                  "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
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
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern:
                                                                '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                                            }),
                                                            (value) =>
                                                              Number.isFinite(Number(value)),
                                                            () => 'must be a finite number',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The memory minimum in GiB.',
                                                      }),
                                                    ]),
                                                  ),
                                                  Max: Type.Optional(
                                                    Type.Intersect([
                                                      Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern:
                                                                '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                                            }),
                                                            (value) =>
                                                              Number.isFinite(Number(value)),
                                                            () => 'must be a finite number',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The memory maximum in GiB.',
                                                      }),
                                                    ]),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                },
                                              ),
                                              Type.Any({
                                                description:
                                                  '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                              }),
                                            ]),
                                          ),
                                          ExcludedInstanceTypes: Type.Optional(
                                            Type.Intersect([
                                              ExcludedInstanceTypesSchema,
                                              Type.Any({
                                                description:
                                                  "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                              }),
                                            ]),
                                          ),
                                          InstanceGenerations: Type.Optional(
                                            Type.Intersect([
                                              InstanceGenerationsSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                                              }),
                                            ]),
                                          ),
                                          SpotMaxPricePercentageOverLowestPrice: Type.Optional(
                                            Type.Intersect([
                                              Codec(
                                                Type.Refine(
                                                  Type.Refine(
                                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                                    (value) => Number.isSafeInteger(Number(value)),
                                                    () => 'must be a safe integer',
                                                  ),
                                                  (value) => Number(value) >= 0,
                                                  () => 'must be >= 0',
                                                ),
                                              )
                                                .Decode((value) => Number(value))
                                                .Encode((value) => String(value)),
                                              Type.Any({
                                                description:
                                                  '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                                              }),
                                            ]),
                                          ),
                                          OnDemandMaxPricePercentageOverLowestPrice: Type.Optional(
                                            Type.Intersect([
                                              Codec(
                                                Type.Refine(
                                                  Type.Refine(
                                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                                    (value) => Number.isSafeInteger(Number(value)),
                                                    () => 'must be a safe integer',
                                                  ),
                                                  (value) => Number(value) >= 0,
                                                  () => 'must be >= 0',
                                                ),
                                              )
                                                .Decode((value) => Number(value))
                                                .Encode((value) => String(value)),
                                              Type.Any({
                                                description:
                                                  '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                                              }),
                                            ]),
                                          ),
                                          BareMetal: Type.Optional(
                                            Type.Intersect([
                                              BareMetalSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                                              }),
                                            ]),
                                          ),
                                          BurstablePerformance: Type.Optional(
                                            Type.Intersect([
                                              BurstablePerformanceSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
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
                                                .Decode((value) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                                )
                                                .Encode((value) => (value ? 'true' : 'false')),
                                              Type.Any({
                                                description:
                                                  '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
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
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern: '^-?(?:0|[1-9]\\d*)$',
                                                            }),
                                                            (value) =>
                                                              Number.isSafeInteger(Number(value)),
                                                            () => 'must be a safe integer',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description:
                                                          'The minimum number of network interfaces.',
                                                      }),
                                                    ]),
                                                  ),
                                                  Max: Type.Optional(
                                                    Type.Intersect([
                                                      Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern: '^-?(?:0|[1-9]\\d*)$',
                                                            }),
                                                            (value) =>
                                                              Number.isSafeInteger(Number(value)),
                                                            () => 'must be a safe integer',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description:
                                                          'The maximum number of network interfaces.',
                                                      }),
                                                    ]),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                },
                                              ),
                                              Type.Any({
                                                description:
                                                  '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                                              }),
                                            ]),
                                          ),
                                          LocalStorage: Type.Optional(
                                            Type.Intersect([
                                              LocalStorageSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                                              }),
                                            ]),
                                          ),
                                          LocalStorageTypes: Type.Optional(
                                            Type.Intersect([
                                              LocalStorageTypesSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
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
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern:
                                                                '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                                            }),
                                                            (value) =>
                                                              Number.isFinite(Number(value)),
                                                            () => 'must be a finite number',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The storage minimum in GB.',
                                                      }),
                                                    ]),
                                                  ),
                                                  Max: Type.Optional(
                                                    Type.Intersect([
                                                      Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern:
                                                                '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                                            }),
                                                            (value) =>
                                                              Number.isFinite(Number(value)),
                                                            () => 'must be a finite number',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The storage maximum in GB.',
                                                      }),
                                                    ]),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                },
                                              ),
                                              Type.Any({
                                                description:
                                                  '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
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
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern: '^-?(?:0|[1-9]\\d*)$',
                                                            }),
                                                            (value) =>
                                                              Number.isSafeInteger(Number(value)),
                                                            () => 'must be a safe integer',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The minimum value in Mbps.',
                                                      }),
                                                    ]),
                                                  ),
                                                  Max: Type.Optional(
                                                    Type.Intersect([
                                                      Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern: '^-?(?:0|[1-9]\\d*)$',
                                                            }),
                                                            (value) =>
                                                              Number.isSafeInteger(Number(value)),
                                                            () => 'must be a safe integer',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The maximum value in Mbps.',
                                                      }),
                                                    ]),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                },
                                              ),
                                              Type.Any({
                                                description:
                                                  '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                              }),
                                            ]),
                                          ),
                                          AcceleratorTypes: Type.Optional(
                                            Type.Intersect([
                                              AcceleratorTypesSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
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
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern: '^-?(?:0|[1-9]\\d*)$',
                                                            }),
                                                            (value) =>
                                                              Number.isSafeInteger(Number(value)),
                                                            () => 'must be a safe integer',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The minimum value.',
                                                      }),
                                                    ]),
                                                  ),
                                                  Max: Type.Optional(
                                                    Type.Intersect([
                                                      Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern: '^-?(?:0|[1-9]\\d*)$',
                                                            }),
                                                            (value) =>
                                                              Number.isSafeInteger(Number(value)),
                                                            () => 'must be a safe integer',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The maximum value.',
                                                      }),
                                                    ]),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                },
                                              ),
                                              Type.Any({
                                                description:
                                                  '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                              }),
                                            ]),
                                          ),
                                          AcceleratorManufacturers: Type.Optional(
                                            Type.Intersect([
                                              AcceleratorManufacturersSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                                              }),
                                            ]),
                                          ),
                                          AcceleratorNames: Type.Optional(
                                            Type.Intersect([
                                              AcceleratorNamesSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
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
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern: '^-?(?:0|[1-9]\\d*)$',
                                                            }),
                                                            (value) =>
                                                              Number.isSafeInteger(Number(value)),
                                                            () => 'must be a safe integer',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The memory minimum in MiB.',
                                                      }),
                                                    ]),
                                                  ),
                                                  Max: Type.Optional(
                                                    Type.Intersect([
                                                      Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern: '^-?(?:0|[1-9]\\d*)$',
                                                            }),
                                                            (value) =>
                                                              Number.isSafeInteger(Number(value)),
                                                            () => 'must be a safe integer',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description: 'The memory maximum in MiB.',
                                                      }),
                                                    ]),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                },
                                              ),
                                              Type.Any({
                                                description:
                                                  '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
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
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern:
                                                                '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                                            }),
                                                            (value) =>
                                                              Number.isFinite(Number(value)),
                                                            () => 'must be a finite number',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description:
                                                          'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                                      }),
                                                    ]),
                                                  ),
                                                  Max: Type.Optional(
                                                    Type.Intersect([
                                                      Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.String({
                                                              pattern:
                                                                '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                                            }),
                                                            (value) =>
                                                              Number.isFinite(Number(value)),
                                                            () => 'must be a finite number',
                                                          ),
                                                          (value) => Number(value) >= 0,
                                                          () => 'must be >= 0',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                      Type.Any({
                                                        description:
                                                          'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                                      }),
                                                    ]),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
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
                                              AllowedInstanceTypesSchema,
                                              Type.Any({
                                                description:
                                                  "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                              }),
                                            ]),
                                          ),
                                        },
                                        {
                                          description:
                                            '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                                        },
                                      ),
                                      Type.Any({
                                        description:
                                          "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                      }),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                                },
                              ),
                            ),
                            Type.Any({
                              description:
                                'Any properties that you specify override the same properties in the launch template.',
                            }),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
                      },
                    ),
                    Type.Any({
                      description:
                        'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
                    }),
                  ]),
                ),
                InstancesDistribution: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        OnDemandAllocationStrategy: Type.Optional(
                          Type.Intersect([
                            XmlStringSchema,
                            Type.Any({
                              description:
                                "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                            }),
                          ]),
                        ),
                        OnDemandBaseCapacity: Type.Optional(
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
                                "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                            }),
                          ]),
                        ),
                        OnDemandPercentageAboveBaseCapacity: Type.Optional(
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
                                '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                            }),
                          ]),
                        ),
                        SpotAllocationStrategy: Type.Optional(
                          Type.Intersect([
                            XmlStringSchema,
                            Type.Any({
                              description:
                                '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                            }),
                          ]),
                        ),
                        SpotInstancePools: Type.Optional(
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
                                '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                            }),
                          ]),
                        ),
                        SpotMaxPrice: Type.Optional(
                          Type.Intersect([
                            MixedInstanceSpotPriceSchema,
                            Type.Any({
                              description:
                                '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                            }),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
                      },
                    ),
                    Type.Any({ description: 'The instances distribution.' }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
              },
            ),
          ),
          InstanceId: Type.Optional(Type.String({ minLength: 1, maxLength: 19 })),
          MinSize: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          MaxSize: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          DesiredCapacity: Type.Optional(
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
          DefaultCooldown: Type.Optional(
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
          AvailabilityZones: Type.Optional(Type.Array(XmlStringMaxLen255Schema)),
          LoadBalancerNames: Type.Optional(Type.Array(XmlStringMaxLen255Schema)),
          TargetGroupARNs: Type.Optional(Type.Array(XmlStringMaxLen511Schema)),
          HealthCheckType: Type.Optional(Type.String({ minLength: 1, maxLength: 32 })),
          HealthCheckGracePeriod: Type.Optional(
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
          PlacementGroup: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          VPCZoneIdentifier: Type.Optional(Type.String({ minLength: 1, maxLength: 2047 })),
          TerminationPolicies: Type.Optional(Type.Array(XmlStringMaxLen1600Schema)),
          NewInstancesProtectedFromScaleIn: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          CapacityRebalance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          LifecycleHookSpecificationList: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  LifecycleHookName: Type.Intersect([
                    AsciiStringMaxLen255Schema,
                    Type.Any({ description: 'The name of the lifecycle hook.' }),
                  ]),
                  LifecycleTransition: Type.Intersect([
                    LifecycleTransitionSchema,
                    Type.Any({
                      description:
                        '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul>',
                    }),
                  ]),
                  NotificationMetadata: Type.Optional(
                    Type.Intersect([
                      XmlStringMaxLen1023Schema,
                      Type.Any({
                        description:
                          'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
                      }),
                    ]),
                  ),
                  HeartbeatTimeout: Type.Optional(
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
                          'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
                      }),
                    ]),
                  ),
                  DefaultResult: Type.Optional(
                    Type.Intersect([
                      LifecycleActionResultSchema,
                      Type.Any({
                        description:
                          '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
                      }),
                    ]),
                  ),
                  NotificationTargetARN: Type.Optional(
                    Type.Intersect([
                      NotificationTargetResourceNameSchema,
                      Type.Any({
                        description:
                          'The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.',
                      }),
                    ]),
                  ),
                  RoleARN: Type.Optional(
                    Type.Intersect([
                      XmlStringMaxLen255Schema,
                      Type.Any({
                        description:
                          '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html#lifecycle-hook-notification-target">Configure a notification target for a lifecycle hook</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.</p>',
                      }),
                    ]),
                  ),
                },
                {
                  description:
                    '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                },
              ),
            ),
          ),
          Tags: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  ResourceId: Type.Optional(
                    Type.Intersect([
                      XmlStringSchema,
                      Type.Any({ description: 'The name of the Auto Scaling group.' }),
                    ]),
                  ),
                  ResourceType: Type.Optional(
                    Type.Intersect([
                      XmlStringSchema,
                      Type.Any({
                        description:
                          'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                      }),
                    ]),
                  ),
                  Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The tag key.' })]),
                  Value: Type.Optional(
                    Type.Intersect([TagValueSchema, Type.Any({ description: 'The tag value.' })]),
                  ),
                  PropagateAtLaunch: Type.Optional(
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
                          'Determines whether the tag is added to new instances as they are launched in the group.',
                      }),
                    ]),
                  ),
                },
                { description: 'Describes a tag for an Auto Scaling group.' },
              ),
            ),
          ),
          ServiceLinkedRoleARN: Type.Optional(Type.String({ minLength: 1, maxLength: 1600 })),
          MaxInstanceLifetime: Type.Optional(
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
          Context: Type.Optional(Type.String()),
          DesiredCapacityType: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          DefaultInstanceWarmup: Type.Optional(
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
          TrafficSources: Type.Optional(Type.Array(TrafficSourceIdentifierSchema)),
          Action: Type.Literal('CreateAutoScalingGroup'),
          Version: Type.Literal('2011-01-01'),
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
    '/#Action=CreateAutoScalingGroup',
    describeRoute({
      operationId: 'POST_CreateAutoScalingGroup',
      description:
        '<p> <b>We strongly recommend using a launch template when calling this operation to ensure full functionality for Amazon EC2 Auto Scaling and Amazon EC2.</b> </p> <p>Creates an Auto Scaling group with the specified name and attributes. </p> <p>If you exceed your maximum limit of Auto Scaling groups, the call fails. To query this limit, call the <a>DescribeAccountLimits</a> API. For information about updating this limit, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For introductory exercises for creating an Auto Scaling group, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/GettingStartedTutorial.html">Getting started with Amazon EC2 Auto Scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-register-lbs-with-asg.html">Tutorial: Set up a scaled and load-balanced application</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroup.html">Auto Scaling groups</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Every Auto Scaling group has three size properties (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'AlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '482': {
          description: 'ResourceContentionFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceContentionFaultSchema)) },
          },
        },
        '483': {
          description: 'ServiceLinkedRoleFailure',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceLinkedRoleFailureSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateAutoScalingGroup'),
          Version: Type.Literal('2011-01-01'),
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
