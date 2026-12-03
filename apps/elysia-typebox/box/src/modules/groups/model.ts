import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  get_groupsQuery: t.Object({
    filter_term: t.Optional(t.String()),
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  post_groupsQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_groupsBody: t.Object({
    name: t.String({
      example: 'Customer Support',
      description:
        'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
    }),
    provenance: t.Optional(
      t.String({
        maxLength: 255,
        example: 'Active Directory',
        description:
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
      }),
    ),
    external_sync_identifier: t.Optional(
      t.String({
        example: 'AD:123456',
        description:
          'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 255,
        example: '"Customer Support Group - as imported from Active Directory"',
        description: 'A human readable description of the group.',
      }),
    ),
    invitability_level: t.Optional(
      t.UnionEnum(['admins_only', 'admins_and_members', 'all_managed_users'], {
        example: 'admins_only',
        description:
          "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
        default: undefined,
      }),
    ),
    member_viewability_level: t.Optional(
      t.UnionEnum(['admins_only', 'admins_and_members', 'all_managed_users'], {
        example: 'admins_only',
        description:
          "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
        default: undefined,
      }),
    ),
  }),
  post_groups_terminate_sessionsBody: t.Object({
    group_ids: t.Array(t.String(), {
      example: ['123456', '456789'],
      description: 'A list of group IDs.',
    }),
  }),
  get_groups_idParams: t.Object({ group_id: t.String() }),
  get_groups_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_groups_idParams: t.Object({ group_id: t.String() }),
  put_groups_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_groups_idBody: t.Object({
    name: t.Optional(
      t.String({
        example: 'Customer Support',
        description:
          'The name of the new group to be created. Must be unique within the\nenterprise.',
      }),
    ),
    provenance: t.Optional(
      t.String({
        maxLength: 255,
        example: 'Active Directory',
        description:
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
      }),
    ),
    external_sync_identifier: t.Optional(
      t.String({
        example: 'AD:123456',
        description:
          'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 255,
        example: '"Customer Support Group - as imported from Active Directory"',
        description: 'A human readable description of the group.',
      }),
    ),
    invitability_level: t.Optional(
      t.UnionEnum(['admins_only', 'admins_and_members', 'all_managed_users'], {
        example: 'admins_only',
        description:
          "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
        default: undefined,
      }),
    ),
    member_viewability_level: t.Optional(
      t.UnionEnum(['admins_only', 'admins_and_members', 'all_managed_users'], {
        example: 'admins_only',
        description:
          "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
        default: undefined,
      }),
    ),
  }),
  delete_groups_idParams: t.Object({ group_id: t.String() }),
  get_groups_id_membershipsParams: t.Object({ group_id: t.String() }),
  get_groups_id_membershipsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  get_groups_id_collaborationsParams: t.Object({ group_id: t.String() }),
  get_groups_id_collaborationsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
