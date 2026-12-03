import { t, type UnwrapSchema } from 'elysia'

export const GroupMembershipsModel = {
  post_group_membershipsQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_group_membershipsBody: t.Object({
    user: t.Object(
      {
        id: t.String({
          example: '1434325',
          description: 'The ID of the user to add to the group.',
        }),
      },
      { description: 'The user to add to the group.' },
    ),
    group: t.Object(
      {
        id: t.String({
          example: '4545523',
          description: 'The ID of the group to add the user to.',
        }),
      },
      { description: 'The group to add the user to.' },
    ),
    role: t.Optional(
      t.UnionEnum(['member', 'admin'], {
        example: 'member',
        description: 'The role of the user in the group.',
        default: undefined,
      }),
    ),
    configurable_permissions: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Boolean({ example: true, description: 'A key value pair of custom permissions.' }),
          {
            example: { can_run_reports: true },
            description:
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  get_group_memberships_idParams: t.Object({ group_membership_id: t.String() }),
  get_group_memberships_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_group_memberships_idParams: t.Object({ group_membership_id: t.String() }),
  put_group_memberships_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_group_memberships_idBody: t.Object({
    role: t.Optional(
      t.UnionEnum(['member', 'admin'], {
        example: 'member',
        description: 'The role of the user in the group.',
        default: undefined,
      }),
    ),
    configurable_permissions: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Boolean({ example: true, description: 'A key value pair of custom permissions.' }),
          {
            example: { can_run_reports: true },
            description:
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  delete_group_memberships_idParams: t.Object({ group_membership_id: t.String() }),
} as const

export type GroupMembershipsModel = {
  [k in keyof typeof GroupMembershipsModel]: UnwrapSchema<(typeof GroupMembershipsModel)[k]>
}
