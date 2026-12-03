import { t, type UnwrapSchema } from 'elysia'
import {
  CodedErrorSchema,
  GroupSettingValueSchema,
  GroupSettingValueUpdateSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'

export const UserGroupsModel = {
  createUserGroupBody: t.Object({
    name: t.String({ example: 'marketing', description: 'The name of the user group.\n' }),
    description: t.String({
      example: 'The marketing team.',
      description: 'The description of the user group.\n',
    }),
    members: t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 2, 3, 4],
      description:
        'An array containing the user IDs of the initial members for the\nnew user group.\n',
    }),
    subgroups: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [11],
        description:
          'An array containing the IDs of the initial subgroups for the new\nuser group.\n\nUser can add subgroups to the new group irrespective of other\npermissions for the new group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
      }),
    ),
    can_add_members_group: t.Optional(
      t.Intersect(
        [
          t.Unknown(),
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
            }),
            t.Object(
              {
                direct_members: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  }),
                ),
                direct_subgroups: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of the groups in the collection of users with this permission.\n',
                  }),
                ),
              },
              { additionalProperties: false, description: 'An object with these fields:\n' },
            ),
          ]),
        ],
        { example: 11 },
      ),
    ),
    can_join_group: t.Optional(
      t.Intersect(
        [
          t.Unknown(),
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
            }),
            t.Object(
              {
                direct_members: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  }),
                ),
                direct_subgroups: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of the groups in the collection of users with this permission.\n',
                  }),
                ),
              },
              { additionalProperties: false, description: 'An object with these fields:\n' },
            ),
          ]),
        ],
        { example: 11 },
      ),
    ),
    can_leave_group: t.Optional(
      t.Intersect(
        [
          t.Unknown(),
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
            }),
            t.Object(
              {
                direct_members: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  }),
                ),
                direct_subgroups: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of the groups in the collection of users with this permission.\n',
                  }),
                ),
              },
              { additionalProperties: false, description: 'An object with these fields:\n' },
            ),
          ]),
        ],
        { example: 15 },
      ),
    ),
    can_manage_group: t.Optional(
      t.Intersect(
        [
          t.Unknown(),
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
            }),
            t.Object(
              {
                direct_members: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  }),
                ),
                direct_subgroups: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of the groups in the collection of users with this permission.\n',
                  }),
                ),
              },
              { additionalProperties: false, description: 'An object with these fields:\n' },
            ),
          ]),
        ],
        { example: 11 },
      ),
    ),
    can_mention_group: t.Optional(
      t.Intersect(
        [
          t.Unknown(),
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
            }),
            t.Object(
              {
                direct_members: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  }),
                ),
                direct_subgroups: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of the groups in the collection of users with this permission.\n',
                  }),
                ),
              },
              { additionalProperties: false, description: 'An object with these fields:\n' },
            ),
          ]),
        ],
        { example: 11 },
      ),
    ),
    can_remove_members_group: t.Optional(
      t.Intersect(
        [
          t.Unknown(),
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
            }),
            t.Object(
              {
                direct_members: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  }),
                ),
                direct_subgroups: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The list of IDs of the groups in the collection of users with this permission.\n',
                  }),
                ),
              },
              { additionalProperties: false, description: 'An object with these fields:\n' },
            ),
          ]),
        ],
        { example: 11 },
      ),
    ),
  }),
  createUserGroupResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        group_id: t.Integer({
          maximum: 9007199254740991,
          description: 'The unique ID of the created user group.\n',
        }),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', group_id: 123 } },
    ),
  ]),
  createUserGroupResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  getUserGroupMembersParams: t.Object({ user_group_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUserGroupMembersQuery: t.Object({ direct_member_only: t.Optional(t.Boolean()) }),
  getUserGroupMembersResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        members: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description: 'A list containing the user IDs of members of the user group.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', members: [10, 12] } },
    ),
  ]),
  updateUserGroupMembersParams: t.Object({
    user_group_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateUserGroupMembersBody: t.Object({
    delete: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [10],
        description: 'The list of user IDs to be removed from the user group.\n',
      }),
    ),
    add: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [12, 13],
        description: 'The list of user IDs to be added to the user group.\n',
      }),
    ),
    delete_subgroups: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [9],
        description:
          'The list of user group IDs to be removed from the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
      }),
    ),
    add_subgroups: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [9],
        description:
          'The list of user group IDs to be added to the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
      }),
    ),
  }),
  updateUserGroupParams: t.Object({ user_group_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateUserGroupBody: t.Object({
    name: t.Optional(
      t.String({
        example: 'marketing team',
        description:
          'The new name of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'The marketing team.',
        description:
          'The new description of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
      }),
    ),
    can_add_members_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    can_join_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    can_leave_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    can_manage_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    can_mention_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    can_remove_members_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    deactivated: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'A deactivated user group can be reactivated by passing this\nparameter as `false`.\n\nPassing `true` does nothing as user group is deactivated\nusing [`POST /user_groups/{user_group_id}/deactivate`](deactivate-user-group)\nendpoint.\n\n**Changes**: New in Zulip 11.0 (feature level 386).\n',
      }),
    ),
  }),
  updateUserGroupResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  getUserGroupsBody: t.Object({
    include_deactivated_groups: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether to include deactivated user groups in the response.\n\n**Changes**: In Zulip 10.0 (feature level 294), renamed\n`allow_deactivated` to `include_deactivated_groups`.\n\nNew in Zulip 10.0 (feature level 290). Previously, deactivated\nuser groups did not exist and thus would never be included in\nthe response.\n',
        default: false,
      }),
    ),
  }),
  getUserGroupsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        user_groups: t.Optional(
          t.Array(
            t.Object(
              {
                description: t.Optional(
                  t.String({ description: 'The human-readable description of the user group.\n' }),
                ),
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: "The user group's integer ID.\n",
                  }),
                ),
                date_created: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                    }),
                    t.Null(),
                  ]),
                ),
                creator_id: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                    }),
                    t.Null(),
                  ]),
                ),
                members: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      "The integer user IDs of the user group's members, which\nare guaranteed to be non-deactivated users in the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n",
                  }),
                ),
                direct_subgroup_ids: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    description:
                      'The integer user group IDs of the direct subgroups.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                  }),
                ),
                name: t.Optional(t.String({ description: 'User group name.\n' })),
                is_system_group: t.Optional(
                  t.Boolean({
                    description:
                      'Whether the user group is a system group which cannot be\nmodified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
                  }),
                ),
                can_add_members_group: t.Optional(
                  t.Intersect([GroupSettingValueSchema, t.Unknown()]),
                ),
                can_join_group: t.Optional(t.Intersect([GroupSettingValueSchema, t.Unknown()])),
                can_leave_group: t.Optional(t.Intersect([GroupSettingValueSchema, t.Unknown()])),
                can_manage_group: t.Optional(t.Intersect([GroupSettingValueSchema, t.Unknown()])),
                can_mention_group: t.Optional(t.Intersect([GroupSettingValueSchema, t.Unknown()])),
                can_remove_members_group: t.Optional(
                  t.Intersect([GroupSettingValueSchema, t.Unknown()]),
                ),
                deactivated: t.Optional(
                  t.Boolean({
                    description:
                      'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'A list of `user_group` objects.\n' },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          user_groups: [
            {
              description: 'Owners of this organization',
              id: 1,
              creator_id: null,
              date_created: null,
              name: 'role:owners',
              members: [1],
              direct_subgroup_ids: [],
              is_system_group: true,
              can_add_members_group: 16,
              can_join_group: 16,
              can_leave_group: 15,
              can_manage_group: 16,
              can_mention_group: 11,
              can_remove_members_group: 16,
            },
            {
              description: 'Administrators of this organization, including owners',
              id: 2,
              creator_id: null,
              date_created: null,
              name: 'role:administrators',
              members: [2],
              direct_subgroup_ids: [1],
              is_system_group: true,
              can_add_members_group: 17,
              can_join_group: 17,
              can_leave_group: 15,
              can_manage_group: 17,
              can_mention_group: 12,
              can_remove_members_group: 16,
            },
            {
              description: 'Characters of Hamlet',
              id: 3,
              creator_id: null,
              date_created: 1717484476,
              name: 'hamletcharacters',
              members: [3, 4],
              direct_subgroup_ids: [],
              is_system_group: false,
              can_add_members_group: 20,
              can_join_group: 20,
              can_leave_group: 15,
              can_manage_group: 20,
              can_mention_group: 13,
              can_remove_members_group: 16,
            },
          ],
        },
      },
    ),
  ]),
  getUserGroupSubgroupsParams: t.Object({
    user_group_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUserGroupSubgroupsQuery: t.Object({
    direct_subgroup_only: t.Optional(t.Boolean({ default: false })),
  }),
  getUserGroupSubgroupsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        subgroups: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description: 'A list containing the IDs of subgroups of the user group.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', subgroups: [2, 3] } },
    ),
  ]),
  updateUserGroupSubgroupsParams: t.Object({
    user_group_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateUserGroupSubgroupsBody: t.Object({
    delete: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [10],
        description: 'The list of user group IDs to be removed from the user group.\n',
      }),
    ),
    add: t.Optional(
      t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
        example: [10],
        description: 'The list of user group IDs to be added to the user group.\n',
      }),
    ),
  }),
  getIsUserGroupMemberParams: t.Object({
    user_group_id: t.Integer({ maximum: 9007199254740991 }),
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getIsUserGroupMemberQuery: t.Object({ direct_member_only: t.Optional(t.Boolean()) }),
  getIsUserGroupMemberResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        is_user_group_member: t.Optional(
          t.Boolean({ description: 'Whether the user is member of user group.\n' }),
        ),
      },
      {
        additionalProperties: false,
        example: { msg: '', result: 'success', is_user_group_member: false },
      },
    ),
  ]),
  deactivateUserGroupParams: t.Object({ user_group_id: t.Integer({ maximum: 9007199254740991 }) }),
  deactivateUserGroupResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
} as const

export type UserGroupsModel = {
  [k in keyof typeof UserGroupsModel]: UnwrapSchema<(typeof UserGroupsModel)[k]>
}
