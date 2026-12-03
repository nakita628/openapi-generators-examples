import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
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
  GetSpotPlacementScoresResultSchema,
  ArchitectureTypeSetSchema,
  VirtualizationTypeSetSchema,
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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(GetSpotPlacementScoresResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          InstanceType: Type.Optional(Type.Array(StringSchema, { minItems: 0, maxItems: 1000 })),
          TargetCapacity: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2000000000,
              () => 'must be <= 2000000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          TargetCapacityUnitType: Type.Optional(
            Type.Union([Type.Literal('vcpu'), Type.Literal('memory-mib'), Type.Literal('units')]),
          ),
          SingleAvailabilityZone: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          RegionName: Type.Optional(Type.Array(StringSchema, { minItems: 0, maxItems: 10 })),
          InstanceRequirementsWithMetadata: Type.Optional(
            Type.Object(
              {
                ArchitectureTypes: Type.Optional(
                  Type.Intersect([
                    ArchitectureTypeSetSchema,
                    Type.Any({ description: 'The architecture type.' }),
                  ]),
                ),
                VirtualizationTypes: Type.Optional(
                  Type.Intersect([
                    VirtualizationTypeSetSchema,
                    Type.Any({ description: 'The virtualization type.' }),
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
                                description:
                                  'The minimum and maximum number of network interfaces.',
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
                        'The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  "<p>The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <p>If you specify <code>InstanceRequirementsWithMetadataRequest</code>, you can't specify <code>InstanceTypes</code>.</p>",
              },
            ),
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
          MaxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          NextToken: Type.Optional(Type.String()),
          Action: Type.Literal('GetSpotPlacementScores'),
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
    '/#Action=GetSpotPlacementScores',
    describeRoute({
      operationId: 'POST_GetSpotPlacementScores',
      description:
        '<p>Calculates the Spot placement score for a Region or Availability Zone based on the specified target capacity and compute requirements.</p> <p>You can specify your compute requirements either by using <code>InstanceRequirementsWithMetadata</code> and letting Amazon EC2 choose the optimal instance types to fulfill your Spot request, or you can specify the instance types by using <code>InstanceTypes</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the Amazon EC2 User Guide.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(GetSpotPlacementScoresResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
          Action: Type.Literal('GetSpotPlacementScores'),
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
