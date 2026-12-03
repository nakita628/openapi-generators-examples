import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.strictObject({
                      result: v.optional(v.any()),
                      msg: v.optional(v.any()),
                      ignored_parameters_unsupported: v.optional(v.any()),
                      group_id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The unique ID of the created user group.\n'),
                      ),
                    }),
                    v.metadata({ examples: [{ msg: '', result: 'success', group_id: 123 }] }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An example JSON error response for when the one of the users does not exist:\n',
                    ),
                    v.metadata({
                      examples: [
                        { result: 'error', code: 'BAD_REQUEST', msg: 'Invalid user ID: 500' },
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
      'form',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the user group.\n'),
          v.metadata({ examples: ['marketing'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the user group.\n'),
          v.metadata({ examples: ['The marketing team.'] }),
        ),
        members: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'An array containing the user IDs of the initial members for the\nnew user group.\n',
          ),
          v.metadata({ examples: [[1, 2, 3, 4]] }),
        ),
        subgroups: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description(
              'An array containing the IDs of the initial subgroups for the new\nuser group.\n\nUser can add subgroups to the new group irrespective of other\npermissions for the new group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
            ),
            v.metadata({ examples: [[11]] }),
          ),
        ),
        can_add_members_group: v.optional(
          v.pipe(
            v.intersect([
              v.pipe(
                v.any(),
                v.description(
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                ),
              ),
              v.union([
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                  ),
                ),
                v.pipe(
                  v.partial(
                    v.strictObject({
                      direct_members: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        ),
                      ),
                      direct_subgroups: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of the groups in the collection of users with this permission.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('An object with these fields:\n'),
                ),
              ]),
            ]),
            v.metadata({ examples: [11] }),
          ),
        ),
        can_join_group: v.optional(
          v.pipe(
            v.intersect([
              v.pipe(
                v.any(),
                v.description(
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                ),
              ),
              v.union([
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                  ),
                ),
                v.pipe(
                  v.partial(
                    v.strictObject({
                      direct_members: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        ),
                      ),
                      direct_subgroups: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of the groups in the collection of users with this permission.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('An object with these fields:\n'),
                ),
              ]),
            ]),
            v.metadata({ examples: [11] }),
          ),
        ),
        can_leave_group: v.optional(
          v.pipe(
            v.intersect([
              v.pipe(
                v.any(),
                v.description(
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                ),
              ),
              v.union([
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                  ),
                ),
                v.pipe(
                  v.partial(
                    v.strictObject({
                      direct_members: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        ),
                      ),
                      direct_subgroups: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of the groups in the collection of users with this permission.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('An object with these fields:\n'),
                ),
              ]),
            ]),
            v.metadata({ examples: [15] }),
          ),
        ),
        can_manage_group: v.optional(
          v.pipe(
            v.intersect([
              v.pipe(
                v.any(),
                v.description(
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
                ),
              ),
              v.union([
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                  ),
                ),
                v.pipe(
                  v.partial(
                    v.strictObject({
                      direct_members: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        ),
                      ),
                      direct_subgroups: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of the groups in the collection of users with this permission.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('An object with these fields:\n'),
                ),
              ]),
            ]),
            v.metadata({ examples: [11] }),
          ),
        ),
        can_mention_group: v.optional(
          v.pipe(
            v.intersect([
              v.pipe(
                v.any(),
                v.description(
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                ),
              ),
              v.union([
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                  ),
                ),
                v.pipe(
                  v.partial(
                    v.strictObject({
                      direct_members: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        ),
                      ),
                      direct_subgroups: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of the groups in the collection of users with this permission.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('An object with these fields:\n'),
                ),
              ]),
            ]),
            v.metadata({ examples: [11] }),
          ),
        ),
        can_remove_members_group: v.optional(
          v.pipe(
            v.intersect([
              v.pipe(
                v.any(),
                v.description(
                  'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                ),
              ),
              v.union([
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                  ),
                ),
                v.pipe(
                  v.partial(
                    v.strictObject({
                      direct_members: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                        ),
                      ),
                      direct_subgroups: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'The list of IDs of the groups in the collection of users with this permission.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('An object with these fields:\n'),
                ),
              ]),
            ]),
            v.metadata({ examples: [11] }),
          ),
        ),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        members: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(
                            'A list containing the user IDs of members of the user group.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ msg: '', result: 'success', members: [10, 12] }] }),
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
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direct_member_only: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          delete: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description('The list of user IDs to be removed from the user group.\n'),
            v.metadata({ examples: [[10]] }),
          ),
          add: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description('The list of user IDs to be added to the user group.\n'),
            v.metadata({ examples: [[12, 13]] }),
          ),
          delete_subgroups: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description(
              'The list of user group IDs to be removed from the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
            ),
            v.metadata({ examples: [[9]] }),
          ),
          add_subgroups: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description(
              'The list of user group IDs to be added to the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
            ),
            v.metadata({ examples: [[9]] }),
          ),
        }),
      ),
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
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description('An example JSON response when the user group ID is invalid:\n'),
                    v.metadata({
                      examples: [
                        { code: 'BAD_REQUEST', msg: 'Invalid user group', result: 'error' },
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
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'The new name of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
            ),
            v.metadata({ examples: ['marketing team'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'The new description of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
            ),
            v.metadata({ examples: ['The marketing team.'] }),
          ),
          can_add_members_group: v.intersect([
            v.pipe(
              v.any(),
              v.description(
                'The set of users who have permission to add members to this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              ),
              v.metadata({
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            ),
            v.strictObject({
              new: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  ),
                ),
                v.union([
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  ),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        direct_members: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          ),
                        ),
                        direct_subgroups: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('An object with these fields:\n'),
                  ),
                ]),
              ]),
              old: v.optional(
                v.intersect([
                  v.pipe(
                    v.any(),
                    v.description(
                      'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    ),
                  ),
                  v.union([
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                      ),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          direct_members: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            ),
                          ),
                          direct_subgroups: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('An object with these fields:\n'),
                    ),
                  ]),
                ]),
              ),
            }),
          ]),
          can_join_group: v.intersect([
            v.pipe(
              v.any(),
              v.description(
                'The set of users who have permission to join this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              ),
              v.metadata({
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            ),
            v.strictObject({
              new: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  ),
                ),
                v.union([
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  ),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        direct_members: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          ),
                        ),
                        direct_subgroups: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('An object with these fields:\n'),
                  ),
                ]),
              ]),
              old: v.optional(
                v.intersect([
                  v.pipe(
                    v.any(),
                    v.description(
                      'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    ),
                  ),
                  v.union([
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                      ),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          direct_members: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            ),
                          ),
                          direct_subgroups: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('An object with these fields:\n'),
                    ),
                  ]),
                ]),
              ),
            }),
          ]),
          can_leave_group: v.intersect([
            v.pipe(
              v.any(),
              v.description(
                'The set of users who have permission to leave this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              ),
              v.metadata({
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
            ),
            v.strictObject({
              new: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  ),
                ),
                v.union([
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  ),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        direct_members: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          ),
                        ),
                        direct_subgroups: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('An object with these fields:\n'),
                  ),
                ]),
              ]),
              old: v.optional(
                v.intersect([
                  v.pipe(
                    v.any(),
                    v.description(
                      'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    ),
                  ),
                  v.union([
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                      ),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          direct_members: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            ),
                          ),
                          direct_subgroups: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('An object with these fields:\n'),
                    ),
                  ]),
                ]),
              ),
            }),
          ]),
          can_manage_group: v.intersect([
            v.pipe(
              v.any(),
              v.description(
                'The set of users who have permission to [manage this user group][manage-user-groups]\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
              ),
              v.metadata({
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            ),
            v.strictObject({
              new: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  ),
                ),
                v.union([
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  ),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        direct_members: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          ),
                        ),
                        direct_subgroups: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('An object with these fields:\n'),
                  ),
                ]),
              ]),
              old: v.optional(
                v.intersect([
                  v.pipe(
                    v.any(),
                    v.description(
                      'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    ),
                  ),
                  v.union([
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                      ),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          direct_members: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            ),
                          ),
                          direct_subgroups: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('An object with these fields:\n'),
                    ),
                  ]),
                ]),
              ),
            }),
          ]),
          can_mention_group: v.intersect([
            v.pipe(
              v.any(),
              v.description(
                'The set of users who have permission to [mention this group][mentions],\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\n**Changes**: In Zulip 9.0 (feature level 260), this parameter was\nupdated to only accept an object with the `old` and `new` fields\ndescribed below. Prior to this feature level, this parameter could be\neither of the two forms of a [group-setting value][setting-values].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[mentions]: /help/mention-a-user-or-group\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[setting-values]: /api/group-setting-values\n',
              ),
              v.metadata({
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            ),
            v.strictObject({
              new: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  ),
                ),
                v.union([
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  ),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        direct_members: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          ),
                        ),
                        direct_subgroups: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('An object with these fields:\n'),
                  ),
                ]),
              ]),
              old: v.optional(
                v.intersect([
                  v.pipe(
                    v.any(),
                    v.description(
                      'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    ),
                  ),
                  v.union([
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                      ),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          direct_members: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            ),
                          ),
                          direct_subgroups: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('An object with these fields:\n'),
                    ),
                  ]),
                ]),
              ),
            }),
          ]),
          can_remove_members_group: v.intersect([
            v.pipe(
              v.any(),
              v.description(
                'The set of users who have permission to remove members from this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              ),
              v.metadata({
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 11 }],
              }),
            ),
            v.strictObject({
              new: v.intersect([
                v.pipe(
                  v.any(),
                  v.description(
                    'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                  ),
                ),
                v.union([
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  ),
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        direct_members: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                          ),
                        ),
                        direct_subgroups: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description(
                            'The list of IDs of the groups in the collection of users with this permission.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('An object with these fields:\n'),
                  ),
                ]),
              ]),
              old: v.optional(
                v.intersect([
                  v.pipe(
                    v.any(),
                    v.description(
                      'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                    ),
                  ),
                  v.union([
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'The ID of the [user group](/help/user-groups) with this permission.\n',
                      ),
                    ),
                    v.pipe(
                      v.partial(
                        v.strictObject({
                          direct_members: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            ),
                          ),
                          direct_subgroups: v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'The list of IDs of the groups in the collection of users with this permission.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('An object with these fields:\n'),
                    ),
                  ]),
                ]),
              ),
            }),
          ]),
          deactivated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'A deactivated user group can be reactivated by passing this\nparameter as `false`.\n\nPassing `true` does nothing as user group is deactivated\nusing [`POST /user_groups/{user_group_id}/deactivate`](deactivate-user-group)\nendpoint.\n\n**Changes**: New in Zulip 11.0 (feature level 386).\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        user_groups: v.pipe(
                          v.array(
                            v.partial(
                              v.strictObject({
                                description: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The human-readable description of the user group.\n',
                                  ),
                                ),
                                id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description("The user group's integer ID.\n"),
                                ),
                                date_created: v.pipe(
                                  v.nullable(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                                  ),
                                ),
                                creator_id: v.pipe(
                                  v.nullable(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                                  ),
                                ),
                                members: v.pipe(
                                  v.array(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    "The integer user IDs of the user group's members, which\nare guaranteed to be non-deactivated users in the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n",
                                  ),
                                ),
                                direct_subgroup_ids: v.pipe(
                                  v.array(v.pipe(v.number(), v.integer())),
                                  v.description(
                                    'The integer user group IDs of the direct subgroups.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                                  ),
                                ),
                                name: v.pipe(v.string(), v.description('User group name.\n')),
                                is_system_group: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the user group is a system group which cannot be\nmodified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
                                  ),
                                ),
                                can_add_members_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                    ),
                                  ),
                                ]),
                                can_join_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                    ),
                                  ),
                                ]),
                                can_leave_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                    ),
                                  ),
                                ]),
                                can_manage_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                                    ),
                                  ),
                                ]),
                                can_mention_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                                    ),
                                  ),
                                ]),
                                can_remove_members_group: v.intersect([
                                  GroupSettingValueSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                    ),
                                  ),
                                ]),
                                deactivated: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('A list of `user_group` objects.\n'),
                        ),
                      }),
                    ),
                    v.metadata({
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
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        include_deactivated_groups: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Whether to include deactivated user groups in the response.\n\n**Changes**: In Zulip 10.0 (feature level 294), renamed\n`allow_deactivated` to `include_deactivated_groups`.\n\nNew in Zulip 10.0 (feature level 290). Previously, deactivated\nuser groups did not exist and thus would never be included in\nthe response.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        subgroups: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(
                            'A list containing the IDs of subgroups of the user group.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ msg: '', result: 'success', subgroups: [2, 3] }] }),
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
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        direct_subgroup_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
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
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          delete: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description('The list of user group IDs to be removed from the user group.\n'),
            v.metadata({ examples: [[10]] }),
          ),
          add: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description('The list of user group IDs to be added to the user group.\n'),
            v.metadata({ examples: [[10]] }),
          ),
        }),
      ),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        is_user_group_member: v.pipe(
                          v.boolean(),
                          v.description('Whether the user is member of user group.\n'),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [{ msg: '', result: 'success', is_user_group_member: false }],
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
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direct_member_only: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
                v.union([
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON response when the user group ID is invalid.\n',
                      ),
                      v.metadata({
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Invalid user group', result: 'error' },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON response when the user group being deactivated\nis used for a setting or as a subgroup.\n\n**Changes**: New in Zulip 10.0 (feature level 298). Previously,\nthis error returned the `"BAD_REQUEST"` code.\n',
                      ),
                      v.metadata({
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
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        user_group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
