import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  CreditSpecificationRequestSchema,
  ElasticGpuSpecificationListSchema,
  ImageIdSchema,
  InstanceRequirementsRequestSchema,
  InstanceTypeSchema,
  KernelIdSchema,
  KeyPairNameSchema,
  LaunchTemplateBlockDeviceMappingRequestListSchema,
  LaunchTemplateCapacityReservationSpecificationRequestSchema,
  LaunchTemplateCpuOptionsRequestSchema,
  LaunchTemplateElasticInferenceAcceleratorListSchema,
  LaunchTemplateEnclaveOptionsRequestSchema,
  LaunchTemplateHibernationOptionsRequestSchema,
  LaunchTemplateIamInstanceProfileSpecificationRequestSchema,
  LaunchTemplateInstanceMaintenanceOptionsRequestSchema,
  LaunchTemplateInstanceMarketOptionsRequestSchema,
  LaunchTemplateInstanceMetadataOptionsRequestSchema,
  LaunchTemplateInstanceNetworkInterfaceSpecificationRequestListSchema,
  LaunchTemplateLicenseSpecificationListRequestSchema,
  LaunchTemplatePlacementRequestSchema,
  LaunchTemplatePrivateDnsNameOptionsRequestSchema,
  LaunchTemplateTagSpecificationRequestListSchema,
  LaunchTemplatesMonitoringRequestSchema,
  RamdiskIdSchema,
  SecurityGroupIdStringListSchema,
  SecurityGroupStringListSchema,
  ShutdownBehaviorSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreatelaunchtemplateModel = {
  GET_CreateLaunchTemplateQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    LaunchTemplateName: t.String({
      pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+',
      minLength: 3,
      maxLength: 128,
    }),
    VersionDescription: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
    LaunchTemplateData: t.ObjectString(
      {
        KernelId: t.Optional(t.Intersect([KernelIdSchema, t.Unknown()])),
        EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        IamInstanceProfile: t.Optional(
          t.Intersect([LaunchTemplateIamInstanceProfileSpecificationRequestSchema, t.Unknown()]),
        ),
        BlockDeviceMappings: t.Optional(
          t.Intersect([LaunchTemplateBlockDeviceMappingRequestListSchema, t.Unknown()]),
        ),
        NetworkInterfaces: t.Optional(
          t.Intersect([
            LaunchTemplateInstanceNetworkInterfaceSpecificationRequestListSchema,
            t.Unknown(),
          ]),
        ),
        ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
        InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
        KeyName: t.Optional(t.Intersect([KeyPairNameSchema, t.Unknown()])),
        Monitoring: t.Optional(t.Intersect([LaunchTemplatesMonitoringRequestSchema, t.Unknown()])),
        Placement: t.Optional(t.Intersect([LaunchTemplatePlacementRequestSchema, t.Unknown()])),
        RamDiskId: t.Optional(t.Intersect([RamdiskIdSchema, t.Unknown()])),
        DisableApiTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        InstanceInitiatedShutdownBehavior: t.Optional(
          t.Intersect([ShutdownBehaviorSchema, t.Unknown()]),
        ),
        UserData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        TagSpecifications: t.Optional(
          t.Intersect([LaunchTemplateTagSpecificationRequestListSchema, t.Unknown()]),
        ),
        ElasticGpuSpecifications: t.Optional(
          t.Intersect([ElasticGpuSpecificationListSchema, t.Unknown()]),
        ),
        ElasticInferenceAccelerators: t.Optional(
          t.Intersect([LaunchTemplateElasticInferenceAcceleratorListSchema, t.Unknown()]),
        ),
        SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
        SecurityGroups: t.Optional(t.Intersect([SecurityGroupStringListSchema, t.Unknown()])),
        InstanceMarketOptions: t.Optional(
          t.Intersect([LaunchTemplateInstanceMarketOptionsRequestSchema, t.Unknown()]),
        ),
        CreditSpecification: t.Optional(
          t.Intersect([CreditSpecificationRequestSchema, t.Unknown()]),
        ),
        CpuOptions: t.Optional(t.Intersect([LaunchTemplateCpuOptionsRequestSchema, t.Unknown()])),
        CapacityReservationSpecification: t.Optional(
          t.Intersect([LaunchTemplateCapacityReservationSpecificationRequestSchema, t.Unknown()]),
        ),
        LicenseSpecifications: t.Optional(
          t.Intersect([LaunchTemplateLicenseSpecificationListRequestSchema, t.Unknown()]),
        ),
        HibernationOptions: t.Optional(
          t.Intersect([LaunchTemplateHibernationOptionsRequestSchema, t.Unknown()]),
        ),
        MetadataOptions: t.Optional(
          t.Intersect([LaunchTemplateInstanceMetadataOptionsRequestSchema, t.Unknown()]),
        ),
        EnclaveOptions: t.Optional(
          t.Intersect([LaunchTemplateEnclaveOptionsRequestSchema, t.Unknown()]),
        ),
        InstanceRequirements: t.Optional(
          t.Intersect([InstanceRequirementsRequestSchema, t.Unknown()]),
        ),
        PrivateDnsNameOptions: t.Optional(
          t.Intersect([LaunchTemplatePrivateDnsNameOptionsRequestSchema, t.Unknown()]),
        ),
        MaintenanceOptions: t.Optional(
          t.Intersect([LaunchTemplateInstanceMaintenanceOptionsRequestSchema, t.Unknown()]),
        ),
        DisableApiStop: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      },
      {
        description:
          '<p>The information to include in the launch template.</p> <note> <p>You must specify at least one parameter for the launch template data.</p> </note>',
      },
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateLaunchTemplate'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateLaunchTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLaunchTemplateQuery: t.Object({
    Action: t.Literal('CreateLaunchTemplate'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateLaunchTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatelaunchtemplateModel = {
  [k in keyof typeof ActionCreatelaunchtemplateModel]: UnwrapSchema<
    (typeof ActionCreatelaunchtemplateModel)[k]
  >
}
