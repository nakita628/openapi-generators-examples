import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreateplacementgroupModel = {
  GET_CreatePlacementGroupQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    GroupName: t.Optional(t.String()),
    Strategy: t.Optional(t.UnionEnum(['cluster', 'spread', 'partition'], { default: undefined })),
    PartitionCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    SpreadLevel: t.Optional(t.UnionEnum(['host', 'rack'], { default: undefined })),
    Action: t.Literal('CreatePlacementGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreatePlacementGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreatePlacementGroupQuery: t.Object({
    Action: t.Literal('CreatePlacementGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreatePlacementGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateplacementgroupModel = {
  [k in keyof typeof ActionCreateplacementgroupModel]: UnwrapSchema<
    (typeof ActionCreateplacementgroupModel)[k]
  >
}
