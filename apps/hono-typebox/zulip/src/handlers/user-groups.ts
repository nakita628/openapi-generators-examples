import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const userGroupsHandler = new Hono()
  .post(
    '/user_groups/create',
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({
          description: 'The name of the user group.\n',
          examples: ['marketing'],
        }),
        description: Type.String({
          description: 'The description of the user group.\n',
          examples: ['The marketing team.'],
        }),
        members: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          {
            description:
              'An array containing the user IDs of the initial members for the\nnew user group.\n',
            examples: [[1, 2, 3, 4]],
          },
        ),
        subgroups: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description:
                'An array containing the IDs of the initial subgroups for the new\nuser group.\n\nUser can add subgroups to the new group irrespective of other\npermissions for the new group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
              examples: [[11]],
            },
          ),
        ),
        can_add_members_group: Type.Optional(
          Type.Intersect(
            [
              Type.Any({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Object(
                  {
                    direct_members: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        },
                      ),
                    ),
                    direct_subgroups: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false, description: 'An object with these fields:\n' },
                ),
              ]),
            ],
            { examples: [11] },
          ),
        ),
        can_join_group: Type.Optional(
          Type.Intersect(
            [
              Type.Any({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Object(
                  {
                    direct_members: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        },
                      ),
                    ),
                    direct_subgroups: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false, description: 'An object with these fields:\n' },
                ),
              ]),
            ],
            { examples: [11] },
          ),
        ),
        can_leave_group: Type.Optional(
          Type.Intersect(
            [
              Type.Any({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Object(
                  {
                    direct_members: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        },
                      ),
                    ),
                    direct_subgroups: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false, description: 'An object with these fields:\n' },
                ),
              ]),
            ],
            { examples: [15] },
          ),
        ),
        can_manage_group: Type.Optional(
          Type.Intersect(
            [
              Type.Any({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
              }),
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Object(
                  {
                    direct_members: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        },
                      ),
                    ),
                    direct_subgroups: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false, description: 'An object with these fields:\n' },
                ),
              ]),
            ],
            { examples: [11] },
          ),
        ),
        can_mention_group: Type.Optional(
          Type.Intersect(
            [
              Type.Any({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
              }),
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Object(
                  {
                    direct_members: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        },
                      ),
                    ),
                    direct_subgroups: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false, description: 'An object with these fields:\n' },
                ),
              ]),
            ],
            { examples: [11] },
          ),
        ),
        can_remove_members_group: Type.Optional(
          Type.Intersect(
            [
              Type.Any({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Object(
                  {
                    direct_members: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        },
                      ),
                    ),
                    direct_subgroups: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false, description: 'An object with these fields:\n' },
                ),
              ]),
            ],
            { examples: [11] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/members',
    tbValidator(
      'param',
      Type.Object({
        user_group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direct_member_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/members',
    tbValidator(
      'param',
      Type.Object({
        user_group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        delete: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description: 'The list of user IDs to be removed from the user group.\n',
              examples: [[10]],
            },
          ),
        ),
        add: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description: 'The list of user IDs to be added to the user group.\n',
              examples: [[12, 13]],
            },
          ),
        ),
        delete_subgroups: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description:
                'The list of user group IDs to be removed from the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
              examples: [[9]],
            },
          ),
        ),
        add_subgroups: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description:
                'The list of user group IDs to be added to the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
              examples: [[9]],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user_groups/:user_group_id',
    tbValidator(
      'param',
      Type.Object({
        user_group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              'The new name of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
            examples: ['marketing team'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'The new description of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
            examples: ['The marketing team.'],
          }),
        ),
        can_add_members_group: Type.Optional(
          Type.Intersect([
            Type.Any({
              description:
                'The set of users who have permission to add members to this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
            }),
            Type.Object(
              {
                new: Type.Intersect([
                  Type.Any({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Object(
                      {
                        direct_members: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            },
                          ),
                        ),
                        direct_subgroups: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'An object with these fields:\n',
                      },
                    ),
                  ]),
                ]),
                old: Type.Optional(
                  Type.Intersect([
                    Type.Any({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        can_join_group: Type.Optional(
          Type.Intersect([
            Type.Any({
              description:
                'The set of users who have permission to join this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
            }),
            Type.Object(
              {
                new: Type.Intersect([
                  Type.Any({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Object(
                      {
                        direct_members: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            },
                          ),
                        ),
                        direct_subgroups: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'An object with these fields:\n',
                      },
                    ),
                  ]),
                ]),
                old: Type.Optional(
                  Type.Intersect([
                    Type.Any({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        can_leave_group: Type.Optional(
          Type.Intersect([
            Type.Any({
              description:
                'The set of users who have permission to leave this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
            }),
            Type.Object(
              {
                new: Type.Intersect([
                  Type.Any({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Object(
                      {
                        direct_members: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            },
                          ),
                        ),
                        direct_subgroups: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'An object with these fields:\n',
                      },
                    ),
                  ]),
                ]),
                old: Type.Optional(
                  Type.Intersect([
                    Type.Any({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        can_manage_group: Type.Optional(
          Type.Intersect([
            Type.Any({
              description:
                'The set of users who have permission to [manage this user group][manage-user-groups]\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
              examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
            }),
            Type.Object(
              {
                new: Type.Intersect([
                  Type.Any({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Object(
                      {
                        direct_members: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            },
                          ),
                        ),
                        direct_subgroups: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'An object with these fields:\n',
                      },
                    ),
                  ]),
                ]),
                old: Type.Optional(
                  Type.Intersect([
                    Type.Any({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        can_mention_group: Type.Optional(
          Type.Intersect([
            Type.Any({
              description:
                'The set of users who have permission to [mention this group][mentions],\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\n**Changes**: In Zulip 9.0 (feature level 260), this parameter was\nupdated to only accept an object with the `old` and `new` fields\ndescribed below. Prior to this feature level, this parameter could be\neither of the two forms of a [group-setting value][setting-values].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[mentions]: /help/mention-a-user-or-group\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[setting-values]: /api/group-setting-values\n',
              examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
            }),
            Type.Object(
              {
                new: Type.Intersect([
                  Type.Any({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Object(
                      {
                        direct_members: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            },
                          ),
                        ),
                        direct_subgroups: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'An object with these fields:\n',
                      },
                    ),
                  ]),
                ]),
                old: Type.Optional(
                  Type.Intersect([
                    Type.Any({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        can_remove_members_group: Type.Optional(
          Type.Intersect([
            Type.Any({
              description:
                'The set of users who have permission to remove members from this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
            }),
            Type.Object(
              {
                new: Type.Intersect([
                  Type.Any({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Object(
                      {
                        direct_members: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            },
                          ),
                        ),
                        direct_subgroups: Type.Optional(
                          Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            {
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'An object with these fields:\n',
                      },
                    ),
                  ]),
                ]),
                old: Type.Optional(
                  Type.Intersect([
                    Type.Any({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        deactivated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups',
    tbValidator(
      'form',
      Type.Object({
        include_deactivated_groups: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/subgroups',
    tbValidator(
      'param',
      Type.Object({
        user_group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direct_subgroup_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/subgroups',
    tbValidator(
      'param',
      Type.Object({
        user_group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        delete: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description: 'The list of user group IDs to be removed from the user group.\n',
              examples: [[10]],
            },
          ),
        ),
        add: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description: 'The list of user group IDs to be added to the user group.\n',
              examples: [[10]],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/members/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direct_member_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/deactivate',
    tbValidator(
      'param',
      Type.Object({
        user_group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
