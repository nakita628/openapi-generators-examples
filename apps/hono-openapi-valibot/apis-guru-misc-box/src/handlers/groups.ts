import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  CollaborationsSchema,
  GroupSchema,
  GroupMembershipsSchema,
  GroupsSchema,
  SessionTerminationMessageSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      description:
        "Retrieves all of the groups for a given enterprise. The user\nmust have admin permissions to inspect enterprise's groups.",
      operationId: 'get_groups',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupsSchema) } },
          description:
            'Returns a collection of group objects. If there are no groups, an\nempty collection will be returned.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List groups for enterprise',
      tags: ['Groups'],
    }),
    validator(
      'query',
      v.object({
        filter_term: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      description:
        'Creates a new group of users in an enterprise. Only users with admin\npermissions can create new groups.',
      operationId: 'post_groups',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Returns the new group object.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error a conflict is stopping the group from being created.\n\n* `invalid_parameter`: Often returned if the group name is not unique in\nthe enterprise.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create group',
      tags: ['Groups'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
        ),
        external_sync_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
        ),
        invitability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
        member_viewability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
          ),
          v.metadata({ examples: ['Customer Support'] }),
        ),
        provenance: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/terminate_sessions',
    describeRoute({
      description:
        "Validates the roles and permissions of the group,\nand creates asynchronous jobs\nto terminate the group's sessions.\nReturns the status for the POST request.",
      operationId: 'post_groups_terminate_sessions',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(SessionTerminationMessageSchema) } },
          description: 'Returns a message about the request status.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if some of the parameters are\nnot valid.\n\n* `Groups can not be NULL or EMPTY` when no value is provided\n* `group id format is string` when the provided group id format\nis incorrect\n* `Supported payload format is JSON` when the provided payload\nformat is incorrect',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if there are insufficient permissions.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the resource could not be found.',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the request limit is exceeded.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if there is an internal server issue.',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the request timed out.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create jobs to terminate user group session',
      tags: ['Groups'],
    }),
    validator(
      'json',
      v.object({
        group_ids: v.pipe(
          v.array(v.string()),
          v.description('A list of group IDs'),
          v.metadata({ examples: [['123456', '456789']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    describeRoute({
      description:
        'Retrieves information about a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'get_groups_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Returns the group object',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get group',
      tags: ['Groups'],
    }),
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:group_id',
    describeRoute({
      description:
        'Updates a specific group. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'put_groups_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Returns the updated group object.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error a conflict is stopping the group from being created.\n\n* `invalid_parameter`: Often returned if the group name is not unique in\nthe enterprise.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update group',
      tags: ['Groups'],
    }),
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
          external_sync_identifier: v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
          invitability_level: v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
          member_viewability_level: v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'The name of the new group to be created. Must be unique within the\nenterprise.',
            ),
            v.metadata({ examples: ['Customer Support'] }),
          ),
          provenance: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id',
    describeRoute({
      description:
        'Permanently deletes a group. Only users with\nadmin-level permissions will be able to use this API.',
      operationId: 'delete_groups_id',
      responses: {
        '204': {
          description: 'A blank response is returned if the group was\nsuccessfully deleted.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove group',
      tags: ['Groups'],
    }),
    validator('param', v.object({ group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/collaborations',
    describeRoute({
      description:
        "Retrieves all the collaborations for a group. The user\nmust have admin permissions to inspect enterprise's groups.\n\nEach collaboration object has details on which files or\nfolders the group has access to and with what role.",
      operationId: 'get_groups_id_collaborations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollaborationsSchema) } },
          description:
            'Returns a collection of collaboration objects. If there are no\ncollaborations, an empty collection will be returned.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List group collaborations',
      tags: ['Collaborations (List)'],
    }),
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/memberships',
    describeRoute({
      description:
        'Retrieves all the members for a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'get_groups_id_memberships',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupMembershipsSchema) } },
          description:
            'Returns a collection of membership objects. If there are no\nmemberships, an empty collection will be returned.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List members of group',
      tags: ['Group memberships'],
    }),
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
