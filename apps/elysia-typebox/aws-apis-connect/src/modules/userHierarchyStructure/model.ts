import { t, type UnwrapSchema } from 'elysia'
import { HierarchyLevelUpdateSchema } from '../../components/schemas'

export const UserHierarchyStructureModel = {
  DescribeUserHierarchyStructureParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DescribeUserHierarchyStructureHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserHierarchyStructureParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateUserHierarchyStructureHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserHierarchyStructureBody: t.Object({
    HierarchyStructure: t.Object(
      {
        LevelOne: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
        LevelTwo: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
        LevelThree: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
        LevelFour: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
        LevelFive: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
      },
      { description: 'Contains information about the level hierarchy to update.' },
    ),
  }),
} as const

export type UserHierarchyStructureModel = {
  [k in keyof typeof UserHierarchyStructureModel]: UnwrapSchema<
    (typeof UserHierarchyStructureModel)[k]
  >
}
