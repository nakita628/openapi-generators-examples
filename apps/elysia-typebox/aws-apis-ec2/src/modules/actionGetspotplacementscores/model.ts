import { t, type UnwrapSchema } from 'elysia'
import {
  ArchitectureTypeSetSchema,
  InstanceRequirementsRequestSchema,
  VirtualizationTypeSetSchema,
} from '../../components/schemas'

export const ActionGetspotplacementscoresModel = {
  GET_GetSpotPlacementScoresQuery: t.Object({
    InstanceType: t.Optional(t.Array(t.String(), { minItems: 0, maxItems: 1000 })),
    TargetCapacity: t.Integer({ minimum: 1, maximum: 2000000000 }),
    TargetCapacityUnitType: t.Optional(
      t.UnionEnum(['vcpu', 'memory-mib', 'units'], { default: undefined }),
    ),
    SingleAvailabilityZone: t.Optional(t.Boolean()),
    RegionName: t.Optional(t.Array(t.String(), { minItems: 0, maxItems: 10 })),
    InstanceRequirementsWithMetadata: t.Optional(
      t.ObjectString(
        {
          ArchitectureTypes: t.Optional(t.Intersect([ArchitectureTypeSetSchema, t.Unknown()])),
          VirtualizationTypes: t.Optional(t.Intersect([VirtualizationTypeSetSchema, t.Unknown()])),
          InstanceRequirements: t.Optional(
            t.Intersect([InstanceRequirementsRequestSchema, t.Unknown()]),
          ),
        },
        {
          description:
            "<p>The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <p>If you specify <code>InstanceRequirementsWithMetadataRequest</code>, you can't specify <code>InstanceTypes</code>.</p>",
        },
      ),
    ),
    DryRun: t.Optional(t.Boolean()),
    MaxResults: t.Optional(t.Integer({ minimum: 10, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetSpotPlacementScores'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetSpotPlacementScoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSpotPlacementScoresQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetSpotPlacementScores'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetSpotPlacementScoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetspotplacementscoresModel = {
  [k in keyof typeof ActionGetspotplacementscoresModel]: UnwrapSchema<
    (typeof ActionGetspotplacementscoresModel)[k]
  >
}
