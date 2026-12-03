import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  CollaborationsOffsetPaginatedSchema,
  GroupFullSchema,
  GroupMembershipsSchema,
  GroupsSchema,
  SessionTerminationMessageSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      operationId: 'get_groups',
      summary: 'List groups for enterprise',
      description:
        "Retrieves all of the groups for a given enterprise. The user\nmust have admin permissions to inspect enterprise's groups.",
      responses: {
        '200': {
          description:
            "Returns a collection of group objects. The collection is empty\nif the enterprise has no groups or if the user doesn't have admin\npermissions, even if the user is a member of groups. To list a\nuser's groups, use\n[List user's groups](https://developer.box.com/reference/get-users-id-memberships).",
          content: { 'application/json': { schema: resolver(GroupsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
      operationId: 'post_groups',
      summary: 'Create group',
      description:
        'Creates a new group of users in an enterprise. Only users with admin\npermissions can create new groups.',
      responses: {
        '201': {
          description: 'Returns the new group object.',
          content: { 'application/json': { schema: resolver(GroupFullSchema) } },
        },
        '409': {
          description:
            'Returns an error a conflict is stopping the group from being created.\n\n* `invalid_parameter`: Often returned if the group name is not unique in\nthe enterprise.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
        external_sync_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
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
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/terminate_sessions',
    describeRoute({
      operationId: 'post_groups_terminate_sessions',
      summary: 'Create jobs to terminate user group session',
      description:
        "Validates the roles and permissions of the group,\nand creates asynchronous jobs\nto terminate the group's sessions.\nReturns the status for the POST request.",
      responses: {
        '202': {
          description: 'Returns a message about the request status.',
          content: { 'application/json': { schema: resolver(SessionTerminationMessageSchema) } },
        },
        '400': {
          description:
            'Returns an error if some of the parameters are\nnot valid.\n\n* `Groups can not be NULL or EMPTY` when no value is provided.\n* `group id format is string` when the provided group id format\nis incorrect.\n* `Supported payload format is JSON` when the provided payload\nformat is incorrect.\n* `Too many users included for this request` when more than 10,000 unique users exist across all specified groups.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description: 'Returns an error if there are insufficient permissions.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error if the resource could not be found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '429': {
          description: 'Returns an error if the request limit is exceeded.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'Returns an error if there is an internal server issue.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '503': {
          description: 'Returns an error if the request timed out.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Session termination'],
    }),
    validator(
      'json',
      v.object({
        group_ids: v.pipe(
          v.array(v.string()),
          v.description('A list of group IDs.'),
          v.metadata({ examples: [['123456', '456789']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    describeRoute({
      operationId: 'get_groups_id',
      summary: 'Get group',
      description:
        'Retrieves information about a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      responses: {
        '200': {
          description: 'Returns the group object.',
          content: { 'application/json': { schema: resolver(GroupFullSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
      operationId: 'put_groups_id',
      summary: 'Update group',
      description:
        'Updates a specific group. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      responses: {
        '200': {
          description: 'Returns the updated group object.',
          content: { 'application/json': { schema: resolver(GroupFullSchema) } },
        },
        '409': {
          description:
            'Returns an error a conflict is stopping the group from being created.\n\n* `invalid_parameter`: Often returned if the group name is not unique in\nthe enterprise.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
          external_sync_identifier: v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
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
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id',
    describeRoute({
      operationId: 'delete_groups_id',
      summary: 'Remove group',
      description:
        'Permanently deletes a group. Only users with\nadmin-level permissions will be able to use this API.',
      responses: {
        '204': {
          description: 'A blank response is returned if the group was\nsuccessfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Groups'],
    }),
    validator('param', v.object({ group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/memberships',
    describeRoute({
      operationId: 'get_groups_id_memberships',
      summary: 'List members of group',
      description:
        'Retrieves all the members for a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      responses: {
        '200': {
          description:
            'Returns a collection of membership objects. If there are no\nmemberships, an empty collection will be returned.',
          content: { 'application/json': { schema: resolver(GroupMembershipsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
  .get(
    '/groups/:group_id/collaborations',
    describeRoute({
      operationId: 'get_groups_id_collaborations',
      summary: 'List group collaborations',
      description:
        "Retrieves all the collaborations for a group. The user\nmust have admin permissions to inspect enterprise's groups.\n\nEach collaboration object has details on which files or\nfolders the group has access to and with what role.",
      responses: {
        '200': {
          description:
            'Returns a collection of collaboration objects. If there are no\ncollaborations, an empty collection will be returned.',
          content: {
            'application/json': { schema: resolver(CollaborationsOffsetPaginatedSchema) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
