import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    group_id: type('number.integer').describe(
                      'The unique ID of the created user group.\n',
                    ),
                    '+': 'reject',
                  }),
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
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON error response for when the one of the users does not exist:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        name: type('string').describe('The name of the user group.\n'),
        description: type('string').describe('The description of the user group.\n'),
        members: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe(
            'An array containing the user IDs of the initial members for the\nnew user group.\n',
          ),
        'subgroups?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe(
            'An array containing the IDs of the initial subgroups for the new\nuser group.\n\nUser can add subgroups to the new group irrespective of other\npermissions for the new group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
          ),
        'can_add_members_group?': type(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ),
        'can_join_group?': type(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ),
        'can_leave_group?': type(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ),
        'can_manage_group?': type(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
          ),
        ).and(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ),
        'can_mention_group?': type(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
          ),
        ).and(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ),
        'can_remove_members_group?': type(
          type('unknown').describe(
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The ID of the [user group](/help/user-groups) with this permission.\n'),
              type({
                'direct_members?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                  ),
                'direct_subgroups?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).array(),
                  )
                  .describe(
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                  ),
                '+': 'reject',
              }).describe('An object with these fields:\n'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'members?': type('number.integer[]').describe(
                      'A list containing the user IDs of members of the user group.\n',
                    ),
                    '+': 'reject',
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
      type({
        user_group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'direct_member_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
      type({
        user_group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'delete?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe('The list of user IDs to be removed from the user group.\n'),
        'add?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe('The list of user IDs to be added to the user group.\n'),
        'delete_subgroups?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe(
            'The list of user group IDs to be removed from the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
          ),
        'add_subgroups?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe(
            'The list of user group IDs to be added to the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
          ),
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
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response when the user group ID is invalid:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'name?': type('string').describe(
          'The new name of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
        ),
        'description?': type('string').describe(
          'The new description of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
        ),
        'can_add_members_group?': type(
          type('unknown').describe(
            'The set of users who have permission to add members to this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_join_group?': type(
          type('unknown').describe(
            'The set of users who have permission to join this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_leave_group?': type(
          type('unknown').describe(
            'The set of users who have permission to leave this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_manage_group?': type(
          type('unknown').describe(
            'The set of users who have permission to [manage this user group][manage-user-groups]\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_mention_group?': type(
          type('unknown').describe(
            'The set of users who have permission to [mention this group][mentions],\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\n**Changes**: In Zulip 9.0 (feature level 260), this parameter was\nupdated to only accept an object with the `old` and `new` fields\ndescribed below. Prior to this feature level, this parameter could be\neither of the two forms of a [group-setting value][setting-values].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[mentions]: /help/mention-a-user-or-group\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[setting-values]: /api/group-setting-values\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_remove_members_group?': type(
          type('unknown').describe(
            'The set of users who have permission to remove members from this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'deactivated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'A deactivated user group can be reactivated by passing this\nparameter as `false`.\n\nPassing `true` does nothing as user group is deactivated\nusing [`POST /user_groups/{user_group_id}/deactivate`](deactivate-user-group)\nendpoint.\n\n**Changes**: New in Zulip 11.0 (feature level 386).\n',
          ),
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'user_groups?': type(
                      type({
                        'description?': type('string').describe(
                          'The human-readable description of the user group.\n',
                        ),
                        'id?': type('number.integer').describe("The user group's integer ID.\n"),
                        'date_created?': type('number.integer | null').describe(
                          'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                        ),
                        'creator_id?': type('number.integer | null').describe(
                          'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                        ),
                        'members?': type('number.integer[]').describe(
                          "The integer user IDs of the user group's members, which\nare guaranteed to be non-deactivated users in the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n",
                        ),
                        'direct_subgroup_ids?': type('number.integer[]').describe(
                          'The integer user group IDs of the direct subgroups.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                        ),
                        'name?': type('string').describe('User group name.\n'),
                        'is_system_group?': type('boolean').describe(
                          'Whether the user group is a system group which cannot be\nmodified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
                        ),
                        'can_add_members_group?': type(GroupSettingValueSchema).and(
                          type('unknown').describe(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                        'can_join_group?': type(GroupSettingValueSchema).and(
                          type('unknown').describe(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                        'can_leave_group?': type(GroupSettingValueSchema).and(
                          type('unknown').describe(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                        'can_manage_group?': type(GroupSettingValueSchema).and(
                          type('unknown').describe(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                          ),
                        ),
                        'can_mention_group?': type(GroupSettingValueSchema).and(
                          type('unknown').describe(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                          ),
                        ),
                        'can_remove_members_group?': type(GroupSettingValueSchema).and(
                          type('unknown').describe(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                        'deactivated?': type('boolean').describe(
                          'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                        ),
                        '+': 'reject',
                      }),
                    )
                      .array()
                      .describe('A list of `user_group` objects.\n'),
                    '+': 'reject',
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
      type({
        'include_deactivated_groups?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to include deactivated user groups in the response.\n\n**Changes**: In Zulip 10.0 (feature level 294), renamed\n`allow_deactivated` to `include_deactivated_groups`.\n\nNew in Zulip 10.0 (feature level 290). Previously, deactivated\nuser groups did not exist and thus would never be included in\nthe response.\n',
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'subgroups?': type('number.integer[]').describe(
                      'A list containing the IDs of subgroups of the user group.\n',
                    ),
                    '+': 'reject',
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
      type({
        user_group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'direct_subgroup_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        user_group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'delete?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe('The list of user group IDs to be removed from the user group.\n'),
        'add?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe('The list of user group IDs to be added to the user group.\n'),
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'is_user_group_member?': type('boolean').describe(
                      'Whether the user is member of user group.\n',
                    ),
                    '+': 'reject',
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
      type({
        user_group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'direct_member_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
                type(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON response when the user group ID is invalid.\n',
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON response when the user group being deactivated\nis used for a setting or as a subgroup.\n\n**Changes**: New in Zulip 10.0 (feature level 298). Previously,\nthis error returned the `"BAD_REQUEST"` code.\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        user_group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
