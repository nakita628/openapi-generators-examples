import { t, type UnwrapSchema } from 'elysia'
import {
  AcceleratorCountRequestSchema,
  AcceleratorManufacturerSetSchema,
  AcceleratorNameSetSchema,
  AcceleratorTotalMemoryMiBRequestSchema,
  AcceleratorTypeSetSchema,
  AllowedInstanceTypeSetSchema,
  BareMetalSchema,
  BaselineEbsBandwidthMbpsRequestSchema,
  BooleanSchema,
  BurstablePerformanceSchema,
  CpuManufacturerSetSchema,
  ExcludedInstanceTypeSetSchema,
  InstanceGenerationSetSchema,
  IntegerSchema,
  LocalStorageSchema,
  LocalStorageTypeSetSchema,
  MemoryGiBPerVCpuRequestSchema,
  MemoryMiBRequestSchema,
  NetworkBandwidthGbpsRequestSchema,
  NetworkInterfaceCountRequestSchema,
  TotalLocalStorageGBRequestSchema,
  VCpuCountRangeRequestSchema,
} from '../../components/schemas'

export const ActionGetinstancetypesfrominstancerequirementsModel = {
  GET_GetInstanceTypesFromInstanceRequirementsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ArchitectureType: t.Array(
      t.UnionEnum(['i386', 'x86_64', 'arm64', 'x86_64_mac', 'arm64_mac'], { default: undefined }),
      { minItems: 0, maxItems: 3 },
    ),
    VirtualizationType: t.Array(t.UnionEnum(['hvm', 'paravirtual'], { default: undefined }), {
      minItems: 0,
      maxItems: 2,
    }),
    InstanceRequirements: t.ObjectString(
      {
        VCpuCount: t.Intersect([VCpuCountRangeRequestSchema, t.Unknown()]),
        MemoryMiB: t.Intersect([MemoryMiBRequestSchema, t.Unknown()]),
        CpuManufacturers: t.Optional(t.Intersect([CpuManufacturerSetSchema, t.Unknown()])),
        MemoryGiBPerVCpu: t.Optional(t.Intersect([MemoryGiBPerVCpuRequestSchema, t.Unknown()])),
        ExcludedInstanceTypes: t.Optional(
          t.Intersect([ExcludedInstanceTypeSetSchema, t.Unknown()]),
        ),
        InstanceGenerations: t.Optional(t.Intersect([InstanceGenerationSetSchema, t.Unknown()])),
        SpotMaxPricePercentageOverLowestPrice: t.Optional(
          t.Intersect([IntegerSchema, t.Unknown()]),
        ),
        OnDemandMaxPricePercentageOverLowestPrice: t.Optional(
          t.Intersect([IntegerSchema, t.Unknown()]),
        ),
        BareMetal: t.Optional(t.Intersect([BareMetalSchema, t.Unknown()])),
        BurstablePerformance: t.Optional(t.Intersect([BurstablePerformanceSchema, t.Unknown()])),
        RequireHibernateSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        NetworkInterfaceCount: t.Optional(
          t.Intersect([NetworkInterfaceCountRequestSchema, t.Unknown()]),
        ),
        LocalStorage: t.Optional(t.Intersect([LocalStorageSchema, t.Unknown()])),
        LocalStorageTypes: t.Optional(t.Intersect([LocalStorageTypeSetSchema, t.Unknown()])),
        TotalLocalStorageGB: t.Optional(
          t.Intersect([TotalLocalStorageGBRequestSchema, t.Unknown()]),
        ),
        BaselineEbsBandwidthMbps: t.Optional(
          t.Intersect([BaselineEbsBandwidthMbpsRequestSchema, t.Unknown()]),
        ),
        AcceleratorTypes: t.Optional(t.Intersect([AcceleratorTypeSetSchema, t.Unknown()])),
        AcceleratorCount: t.Optional(t.Intersect([AcceleratorCountRequestSchema, t.Unknown()])),
        AcceleratorManufacturers: t.Optional(
          t.Intersect([AcceleratorManufacturerSetSchema, t.Unknown()]),
        ),
        AcceleratorNames: t.Optional(t.Intersect([AcceleratorNameSetSchema, t.Unknown()])),
        AcceleratorTotalMemoryMiB: t.Optional(
          t.Intersect([AcceleratorTotalMemoryMiBRequestSchema, t.Unknown()]),
        ),
        NetworkBandwidthGbps: t.Optional(
          t.Intersect([NetworkBandwidthGbpsRequestSchema, t.Unknown()]),
        ),
        AllowedInstanceTypes: t.Optional(t.Intersect([AllowedInstanceTypeSetSchema, t.Unknown()])),
      },
      {
        description:
          '<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      },
    ),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetInstanceTypesFromInstanceRequirements'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetInstanceTypesFromInstanceRequirementsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetInstanceTypesFromInstanceRequirementsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetInstanceTypesFromInstanceRequirements'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetInstanceTypesFromInstanceRequirementsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetinstancetypesfrominstancerequirementsModel = {
  [k in keyof typeof ActionGetinstancetypesfrominstancerequirementsModel]: UnwrapSchema<
    (typeof ActionGetinstancetypesfrominstancerequirementsModel)[k]
  >
}
