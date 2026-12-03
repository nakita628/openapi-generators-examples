import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, GroupMembershipSchema } from '../components'

export const groupMembershipsHandler = new Hono()
  .post(
    '/group_memberships',
    describeRoute({
      description:
        'Creates a group membership. Only users with\nadmin-level permissions will be able to use this API.',
      operationId: 'post_group_memberships',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupMembershipSchema) } },
          description: 'Returns a new group membership object.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the user cannot be added\nto a group.\n\n* `forbidden_by_policy`: Adding a user\nto a group is forbidden due to information\nbarrier restrictions.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add user to group',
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
        'configurable_permissions?': type({
          '[string]': type('boolean').describe('A key value pair of custom permissions.'),
        }).describe(
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        ),
        group: type({
          id: type('string').describe('The ID of the group to add the user to'),
        }).describe('The group to add the user to.'),
        'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
        user: type({
          id: type('string').describe('The ID of the user to add to the group'),
        }).describe('The user to add to the group.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group_memberships/:group_membership_id',
    describeRoute({
      description:
        'Retrieves a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'get_group_memberships_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupMembershipSchema) } },
          description: 'Returns the group membership object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get group membership',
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
      description:
        "Updates a user's group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.",
      operationId: 'put_group_memberships_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupMembershipSchema) } },
          description: 'Returns a new group membership object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update group membership',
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
        'configurable_permissions?': type({
          '[string]': type('boolean').describe('A key value pair of custom permissions.'),
        }).describe(
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        ),
        'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/group_memberships/:group_membership_id',
    describeRoute({
      description:
        'Deletes a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'delete_group_memberships_id',
      responses: {
        '204': {
          description: 'A blank response is returned if the membership was\nsuccessfully deleted.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove user from group',
      tags: ['Group memberships'],
    }),
    validator('param', type({ group_membership_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
