import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GroupSettingValueSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

export const userGroupsHandler = new Hono()
  .post(
    '/user_groups/create',
    describeRoute({
      operationId: 'create-user-group',
      summary: 'Create a user group',
      tags: ['users'],
      description:
        'Create a new [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n',
      responses: {
        '200': {
          description:
            'A success response containing the unique ID of the user group.\nThis field provides a straightforward way to reference the\nnewly created user group.\n\n**Changes**: New in Zulip 10.0 (feature level 317).\n',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      group_id: z
                        .int()
                        .meta({ description: 'The unique ID of the created user group.\n' }),
                    })
                    .meta({ examples: [{ msg: '', result: 'success', group_id: 123 }] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'An example JSON error response for when the one of the users does not exist:\n',
                      examples: [
                        { result: 'error', code: 'BAD_REQUEST', msg: 'Invalid user ID: 500' },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'get-user-group-members',
      summary: 'Get user group members',
      tags: ['users'],
      description:
        'Get the members of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nNew in Zulip 6.0 (feature level 127).\n',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      members: z
                        .array(z.int())
                        .meta({
                          description:
                            'A list containing the user IDs of members of the user group.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ examples: [{ msg: '', result: 'success', members: [10, 12] }] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ direct_member_only: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/members',
    describeRoute({
      operationId: 'update-user-group-members',
      summary: 'Update user group members',
      tags: ['users'],
      description:
        'Update the members of a [user group](/help/user-groups). The\nuser IDs must correspond to non-deactivated users.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 11.0 (feature level 391), members\ncould not be added or removed from a deactivated group.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), group memberships of\ndeactivated users were visible to the API and could be edited via this endpoint.\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'update-user-group',
      summary: 'Update a user group',
      tags: ['users'],
      description:
        'Update the name, description or any of the permission settings\nof a [user group](/help/user-groups).\n\nThis endpoint is also used to reactivate a user group.\n\nNote that while permissions settings of deactivated groups can\nbe edited by this API endpoint, and those permissions settings\ndo affect the ability to modify the deactivated group and its\nmembership, the deactivated group itself cannot be mentioned\nor used in the value of any permission without first being reactivated.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nStarting with Zulip 11.0 (feature level 386), this\nendpoint can be used to reactivate a user group.\n\nPrior to Zulip 10.0 (feature level 340), only the name field\nof deactivated groups could be modified.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description: 'An example JSON response when the user group ID is invalid:\n',
                      examples: [
                        { code: 'BAD_REQUEST', msg: 'Invalid user group', result: 'error' },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'get-user-groups',
      summary: 'Get user groups',
      tags: ['users'],
      description:
        'Fetches all of the user groups in the organization.\n\n!!! warn ""\n\n    **Note**: This endpoint is not available to\n    [guest users](/help/user-roles).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      user_groups: z
                        .array(
                          z.strictObject({
                            description: z
                              .string()
                              .meta({
                                description: 'The human-readable description of the user group.\n',
                              })
                              .exactOptional(),
                            id: z
                              .int()
                              .meta({ description: "The user group's integer ID.\n" })
                              .exactOptional(),
                            date_created: z
                              .int()
                              .nullable()
                              .meta({
                                description:
                                  'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                              })
                              .exactOptional(),
                            creator_id: z
                              .int()
                              .nullable()
                              .meta({
                                description:
                                  'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                              })
                              .exactOptional(),
                            members: z
                              .array(z.int())
                              .meta({
                                description:
                                  "The integer user IDs of the user group's members, which\nare guaranteed to be non-deactivated users in the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n",
                              })
                              .exactOptional(),
                            direct_subgroup_ids: z
                              .array(z.int())
                              .meta({
                                description:
                                  'The integer user group IDs of the direct subgroups.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'User group name.\n' })
                              .exactOptional(),
                            is_system_group: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether the user group is a system group which cannot be\nmodified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
                              })
                              .exactOptional(),
                            can_add_members_group: z
                              .intersection(
                                GroupSettingValueSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                  }),
                              )
                              .exactOptional(),
                            can_join_group: z
                              .intersection(
                                GroupSettingValueSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                  }),
                              )
                              .exactOptional(),
                            can_leave_group: z
                              .intersection(
                                GroupSettingValueSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                  }),
                              )
                              .exactOptional(),
                            can_manage_group: z
                              .intersection(
                                GroupSettingValueSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                                  }),
                              )
                              .exactOptional(),
                            can_mention_group: z
                              .intersection(
                                GroupSettingValueSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                                  }),
                              )
                              .exactOptional(),
                            can_remove_members_group: z
                              .intersection(
                                GroupSettingValueSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                  }),
                              )
                              .exactOptional(),
                            deactivated: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'A list of `user_group` objects.\n' })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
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
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'get-user-group-subgroups',
      summary: 'Get subgroups of a user group',
      tags: ['users'],
      description:
        'Get the subgroups of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nNew in Zulip 6.0 (feature level 127).\n',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      subgroups: z
                        .array(z.int())
                        .meta({
                          description:
                            'A list containing the IDs of subgroups of the user group.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ examples: [{ msg: '', result: 'success', subgroups: [2, 3] }] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ direct_subgroup_only: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/subgroups',
    describeRoute({
      operationId: 'update-user-group-subgroups',
      summary: 'Update subgroups of a user group',
      tags: ['users'],
      description:
        'Update the subgroups of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 11.0 (feature level 391), subgroups\ncould not be added or removed from a deactivated group.\n\nNew in Zulip 6.0 (feature level 127).\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      z.object({
        user_group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'get-is-user-group-member',
      summary: 'Get user group membership status',
      tags: ['users'],
      description:
        'Check whether a user is member of user group.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 12.0 (feature level 458), this endpoint\ndid not support querying group membership of bot users.\n\nPrior to Zulip 10.0 (feature level 303),\nthis would return true when passed a deactivated user\nwho was a member of the user group before being deactivated.\n\nNew in Zulip 6.0 (feature level 127).\n',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      is_user_group_member: z
                        .boolean()
                        .meta({ description: 'Whether the user is member of user group.\n' })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [{ msg: '', result: 'success', is_user_group_member: false }],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator('query', z.object({ direct_member_only: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/deactivate',
    describeRoute({
      operationId: 'deactivate-user-group',
      summary: 'Deactivate a user group',
      tags: ['users'],
      description:
        'Deactivate a user group. Deactivated user groups cannot be\nused for mentions, permissions, or any other purpose, but can\nbe reactivated or renamed.\n\nDeactivating user groups is preferable to deleting them from\nthe database, since the deactivation model allows audit logs\nof changes to sensitive group-valued permissions to be\nmaintained.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'An example JSON response when the user group ID is invalid.\n',
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Invalid user group', result: 'error' },
                        ],
                      }),
                  ),
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'An example JSON response when the user group being deactivated\nis used for a setting or as a subgroup.\n\n**Changes**: New in Zulip 10.0 (feature level 298). Previously,\nthis error returned the `"BAD_REQUEST"` code.\n',
                        examples: [
                          {
                            code: 'CANNOT_DEACTIVATE_GROUP_IN_USE',
                            msg: 'Cannot deactivate user group in use.',
                            objections: [
                              { type: 'realm', settings: ['can_create_public_channel_group'] },
                            ],
                            result: 'error',
                          },
                        ],
                      }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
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
