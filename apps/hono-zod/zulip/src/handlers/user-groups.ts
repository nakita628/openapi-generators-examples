import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userGroupsHandler = new Hono()
  .post(
    '/user_groups/create',
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the user group.\n', examples: ['marketing'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the user group.\n',
            examples: ['The marketing team.'],
          }),
        members: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              'An array containing the user IDs of the initial members for the\nnew user group.\n',
            examples: [[1, 2, 3, 4]],
          }),
        subgroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              'An array containing the IDs of the initial subgroups for the new\nuser group.\n\nUser can add subgroups to the new group irrespective of other\npermissions for the new group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
            examples: [[11]],
          })
          .exactOptional(),
        can_add_members_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
          )
          .meta({ examples: [11] })
          .exactOptional(),
        can_join_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
          )
          .meta({ examples: [11] })
          .exactOptional(),
        can_leave_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
          )
          .meta({ examples: [15] })
          .exactOptional(),
        can_manage_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
              }),
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
          )
          .meta({ examples: [11] })
          .exactOptional(),
        can_mention_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
              }),
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
          )
          .meta({ examples: [11] })
          .exactOptional(),
        can_remove_members_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              }),
            z.union([
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                }),
              z
                .strictObject({
                  direct_members: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                    })
                    .exactOptional(),
                  direct_subgroups: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'An object with these fields:\n' }),
            ]),
          )
          .meta({ examples: [11] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/members',
    sValidator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ direct_member_only: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/members',
    sValidator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        delete: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description: 'The list of user IDs to be removed from the user group.\n',
            examples: [[10]],
          })
          .exactOptional(),
        add: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description: 'The list of user IDs to be added to the user group.\n',
            examples: [[12, 13]],
          })
          .exactOptional(),
        delete_subgroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              'The list of user group IDs to be removed from the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
            examples: [[9]],
          })
          .exactOptional(),
        add_subgroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              'The list of user group IDs to be added to the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
            examples: [[9]],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user_groups/:user_group_id',
    sValidator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The new name of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
            examples: ['marketing team'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The new description of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
            examples: ['The marketing team.'],
          })
          .exactOptional(),
        can_add_members_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'The set of users who have permission to add members to this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            z.strictObject({
              new: z.intersection(
                z
                  .any()
                  .meta({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                z.union([
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                    }),
                  z
                    .strictObject({
                      direct_members: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        })
                        .exactOptional(),
                      direct_subgroups: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'An object with these fields:\n' }),
                ]),
              ),
              old: z
                .intersection(
                  z
                    .any()
                    .meta({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                  z.union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          'The ID of the [user group](/help/user-groups) with this permission.\n',
                      }),
                    z
                      .strictObject({
                        direct_members: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          })
                          .exactOptional(),
                        direct_subgroups: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'An object with these fields:\n' }),
                  ]),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        can_join_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'The set of users who have permission to join this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            z.strictObject({
              new: z.intersection(
                z
                  .any()
                  .meta({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                z.union([
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                    }),
                  z
                    .strictObject({
                      direct_members: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        })
                        .exactOptional(),
                      direct_subgroups: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'An object with these fields:\n' }),
                ]),
              ),
              old: z
                .intersection(
                  z
                    .any()
                    .meta({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                  z.union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          'The ID of the [user group](/help/user-groups) with this permission.\n',
                      }),
                    z
                      .strictObject({
                        direct_members: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          })
                          .exactOptional(),
                        direct_subgroups: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'An object with these fields:\n' }),
                  ]),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        can_leave_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'The set of users who have permission to leave this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
            z.strictObject({
              new: z.intersection(
                z
                  .any()
                  .meta({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                z.union([
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                    }),
                  z
                    .strictObject({
                      direct_members: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        })
                        .exactOptional(),
                      direct_subgroups: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'An object with these fields:\n' }),
                ]),
              ),
              old: z
                .intersection(
                  z
                    .any()
                    .meta({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                  z.union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          'The ID of the [user group](/help/user-groups) with this permission.\n',
                      }),
                    z
                      .strictObject({
                        direct_members: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          })
                          .exactOptional(),
                        direct_subgroups: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'An object with these fields:\n' }),
                  ]),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        can_manage_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'The set of users who have permission to [manage this user group][manage-user-groups]\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            z.strictObject({
              new: z.intersection(
                z
                  .any()
                  .meta({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                z.union([
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                    }),
                  z
                    .strictObject({
                      direct_members: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        })
                        .exactOptional(),
                      direct_subgroups: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'An object with these fields:\n' }),
                ]),
              ),
              old: z
                .intersection(
                  z
                    .any()
                    .meta({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                  z.union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          'The ID of the [user group](/help/user-groups) with this permission.\n',
                      }),
                    z
                      .strictObject({
                        direct_members: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          })
                          .exactOptional(),
                        direct_subgroups: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'An object with these fields:\n' }),
                  ]),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        can_mention_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'The set of users who have permission to [mention this group][mentions],\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\n**Changes**: In Zulip 9.0 (feature level 260), this parameter was\nupdated to only accept an object with the `old` and `new` fields\ndescribed below. Prior to this feature level, this parameter could be\neither of the two forms of a [group-setting value][setting-values].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[mentions]: /help/mention-a-user-or-group\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[setting-values]: /api/group-setting-values\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            z.strictObject({
              new: z.intersection(
                z
                  .any()
                  .meta({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                z.union([
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                    }),
                  z
                    .strictObject({
                      direct_members: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        })
                        .exactOptional(),
                      direct_subgroups: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'An object with these fields:\n' }),
                ]),
              ),
              old: z
                .intersection(
                  z
                    .any()
                    .meta({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                  z.union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          'The ID of the [user group](/help/user-groups) with this permission.\n',
                      }),
                    z
                      .strictObject({
                        direct_members: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          })
                          .exactOptional(),
                        direct_subgroups: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'An object with these fields:\n' }),
                  ]),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        can_remove_members_group: z
          .intersection(
            z
              .any()
              .meta({
                description:
                  'The set of users who have permission to remove members from this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            z.strictObject({
              new: z.intersection(
                z
                  .any()
                  .meta({
                    description:
                      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  }),
                z.union([
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                    }),
                  z
                    .strictObject({
                      direct_members: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        })
                        .exactOptional(),
                      direct_subgroups: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                          ),
                        )
                        .meta({
                          description:
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'An object with these fields:\n' }),
                ]),
              ),
              old: z
                .intersection(
                  z
                    .any()
                    .meta({
                      description:
                        'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    }),
                  z.union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          'The ID of the [user group](/help/user-groups) with this permission.\n',
                      }),
                    z
                      .strictObject({
                        direct_members: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          })
                          .exactOptional(),
                        direct_subgroups: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'An object with these fields:\n' }),
                  ]),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        deactivated: z
          .stringbool()
          .meta({
            description:
              'A deactivated user group can be reactivated by passing this\nparameter as `false`.\n\nPassing `true` does nothing as user group is deactivated\nusing [`POST /user_groups/{user_group_id}/deactivate`](deactivate-user-group)\nendpoint.\n\n**Changes**: New in Zulip 11.0 (feature level 386).\n',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups',
    sValidator(
      'form',
      z.object({
        include_deactivated_groups: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to include deactivated user groups in the response.\n\n**Changes**: In Zulip 10.0 (feature level 294), renamed\n`allow_deactivated` to `include_deactivated_groups`.\n\nNew in Zulip 10.0 (feature level 290). Previously, deactivated\nuser groups did not exist and thus would never be included in\nthe response.\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/subgroups',
    sValidator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ direct_subgroup_only: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/subgroups',
    sValidator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        delete: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description: 'The list of user group IDs to be removed from the user group.\n',
            examples: [[10]],
          })
          .exactOptional(),
        add: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description: 'The list of user group IDs to be added to the user group.\n',
            examples: [[10]],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/members/:user_id',
    sValidator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ direct_member_only: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/deactivate',
    sValidator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
