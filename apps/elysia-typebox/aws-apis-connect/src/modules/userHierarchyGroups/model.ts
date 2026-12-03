import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const UserHierarchyGroupsModel = {
  CreateUserHierarchyGroupParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  CreateUserHierarchyGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUserHierarchyGroupBody: t.Object({
    Name: t.String({
      description: 'The name of the user hierarchy group. Must not be more than 100 characters.',
    }),
    ParentGroupId: t.Optional(
      t.String({
        description:
          'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  DescribeUserHierarchyGroupParams: t.Object({
    HierarchyGroupId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DescribeUserHierarchyGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteUserHierarchyGroupParams: t.Object({
    HierarchyGroupId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DeleteUserHierarchyGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserHierarchyGroupNameParams: t.Object({
    HierarchyGroupId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateUserHierarchyGroupNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserHierarchyGroupNameBody: t.Object({
    Name: t.String({
      description: 'The name of the hierarchy group. Must not be more than 100 characters.',
    }),
  }),
} as const

export type UserHierarchyGroupsModel = {
  [k in keyof typeof UserHierarchyGroupsModel]: UnwrapSchema<(typeof UserHierarchyGroupsModel)[k]>
}
