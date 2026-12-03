import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, GroupMembershipSchema } from '../components'

export const groupMembershipsHandler = new Hono()
  .post(
    '/group_memberships',
    describeRoute({
      operationId: 'post_group_memberships',
      summary: 'Add user to group',
      description:
        'Creates a group membership. Only users with\nadmin-level permissions will be able to use this API.',
      responses: {
        '201': {
          description: 'Returns a new group membership object.',
          content: { 'application/json': { schema: resolver(GroupMembershipSchema) } },
        },
        '403': {
          description:
            'Returns an error when the user cannot be added\nto a group.\n\n* `forbidden_by_policy`: Adding a user\nto a group is forbidden due to information\nbarrier restrictions.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Group memberships'],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'json',
      type({
        user: type({
          id: type('string').describe('The ID of the user to add to the group.'),
        }).describe('The user to add to the group.'),
        group: type({
          id: type('string').describe('The ID of the group to add the user to.'),
        }).describe('The group to add the user to.'),
        'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
        'configurable_permissions?': type(
          type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
        )
          .or('null')
          .describe(
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group_memberships/:group_membership_id',
    describeRoute({
      operationId: 'get_group_memberships_id',
      summary: 'Get group membership',
      description:
        'Retrieves a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      responses: {
        '200': {
          description: 'Returns the group membership object.',
          content: { 'application/json': { schema: resolver(GroupMembershipSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Group memberships'],
    }),
    validator('param', type({ group_membership_id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group_memberships/:group_membership_id',
    describeRoute({
      operationId: 'put_group_memberships_id',
      summary: 'Update group membership',
      description:
        "Updates a user's group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.",
      responses: {
        '200': {
          description: 'Returns a new group membership object.',
          content: { 'application/json': { schema: resolver(GroupMembershipSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Group memberships'],
    }),
    validator('param', type({ group_membership_id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'json',
      type({
        'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
        'configurable_permissions?': type(
          type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
        )
          .or('null')
          .describe(
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/group_memberships/:group_membership_id',
    describeRoute({
      operationId: 'delete_group_memberships_id',
      summary: 'Remove user from group',
      description:
        'Deletes a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      responses: {
        '204': {
          description: 'A blank response is returned if the membership was\nsuccessfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Group memberships'],
    }),
    validator('param', type({ group_membership_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
