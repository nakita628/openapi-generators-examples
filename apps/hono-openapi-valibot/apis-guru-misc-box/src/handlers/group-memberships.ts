import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        configurable_permissions: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.boolean(),
                v.description('A key value pair of custom permissions.'),
                v.metadata({ examples: [true] }),
              ),
            ),
            v.description(
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            ),
            v.metadata({ examples: [{ can_run_reports: true }] }),
          ),
        ),
        group: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the group to add the user to'),
              v.metadata({ examples: ['4545523'] }),
            ),
          }),
          v.description('The group to add the user to.'),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['member', 'admin']),
            v.description('The role of the user in the group.'),
            v.metadata({ examples: ['member'] }),
          ),
        ),
        user: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user to add to the group'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The user to add to the group.'),
        ),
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
    validator('param', v.object({ group_membership_id: v.string() })),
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
    validator('param', v.object({ group_membership_id: v.string() })),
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
          configurable_permissions: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.boolean(),
                v.description('A key value pair of custom permissions.'),
                v.metadata({ examples: [true] }),
              ),
            ),
            v.description(
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            ),
            v.metadata({ examples: [{ can_run_reports: true }] }),
          ),
          role: v.pipe(
            v.picklist(['member', 'admin']),
            v.description('The role of the user in the group.'),
            v.metadata({ examples: ['member'] }),
          ),
        }),
      ),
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
    validator('param', v.object({ group_membership_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
