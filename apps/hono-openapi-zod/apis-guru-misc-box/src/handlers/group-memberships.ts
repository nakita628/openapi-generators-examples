import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        configurable_permissions: z
          .record(
            z.string(),
            z
              .boolean()
              .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
          )
          .meta({
            description:
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            examples: [{ can_run_reports: true }],
          })
          .exactOptional(),
        group: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the group to add the user to',
                examples: ['4545523'],
              }),
          })
          .meta({ description: 'The group to add the user to.' }),
        role: z
          .enum(['member', 'admin'])
          .meta({ description: 'The role of the user in the group.', examples: ['member'] })
          .exactOptional(),
        user: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the user to add to the group',
                examples: ['1434325'],
              }),
          })
          .meta({ description: 'The user to add to the group.' }),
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
    validator('param', z.object({ group_membership_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('param', z.object({ group_membership_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        configurable_permissions: z
          .record(
            z.string(),
            z
              .boolean()
              .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
          )
          .meta({
            description:
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            examples: [{ can_run_reports: true }],
          })
          .exactOptional(),
        role: z
          .enum(['member', 'admin'])
          .meta({ description: 'The role of the user in the group.', examples: ['member'] })
          .exactOptional(),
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
    validator('param', z.object({ group_membership_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
