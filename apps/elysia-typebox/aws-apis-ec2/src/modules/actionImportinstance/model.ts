import { t, type UnwrapSchema } from 'elysia'
import {
  ArchitectureValuesSchema,
  BooleanSchema,
  DiskImageSchema,
  InstanceTypeSchema,
  PlacementSchema,
  SecurityGroupIdStringListSchema,
  SecurityGroupStringListSchema,
  ShutdownBehaviorSchema,
  StringSchema,
  SubnetIdSchema,
  UserDataSchema,
} from '../../components/schemas'

export const ActionImportinstanceModel = {
  GET_ImportInstanceQuery: t.Object({
    Description: t.Optional(t.String()),
    DiskImage: t.Optional(t.Array(DiskImageSchema)),
    DryRun: t.Optional(t.Boolean()),
    LaunchSpecification: t.Optional(
      t.ObjectString(
        {
          AdditionalInfo: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Architecture: t.Optional(t.Intersect([ArchitectureValuesSchema, t.Unknown()])),
          GroupIds: t.Optional(t.Intersect([SecurityGroupIdStringListSchema, t.Unknown()])),
          GroupNames: t.Optional(t.Intersect([SecurityGroupStringListSchema, t.Unknown()])),
          InstanceInitiatedShutdownBehavior: t.Optional(
            t.Intersect([ShutdownBehaviorSchema, t.Unknown()]),
          ),
          InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
          Monitoring: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          Placement: t.Optional(t.Intersect([PlacementSchema, t.Unknown()])),
          PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
          UserData: t.Optional(t.Intersect([UserDataSchema, t.Unknown()])),
        },
        { description: 'Describes the launch specification for VM import.' },
      ),
    ),
    Platform: t.Literal('Windows'),
    Action: t.Literal('ImportInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ImportInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ImportInstanceQuery: t.Object({
    Action: t.Literal('ImportInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ImportInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionImportinstanceModel = {
  [k in keyof typeof ActionImportinstanceModel]: UnwrapSchema<(typeof ActionImportinstanceModel)[k]>
}
