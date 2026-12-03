import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, GroupMembershipSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupMembershipSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when the user cannot be added\nto a group.\n\n* `forbidden_by_policy`: Adding a user\nto a group is forbidden due to information\nbarrier restrictions.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Group memberships'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user: Type.Object(
            {
              id: Type.String({
                description: 'The ID of the user to add to the group.',
                examples: ['1434325'],
              }),
            },
            { description: 'The user to add to the group.' },
          ),
          group: Type.Object(
            {
              id: Type.String({
                description: 'The ID of the group to add the user to.',
                examples: ['4545523'],
              }),
            },
            { description: 'The group to add the user to.' },
          ),
          role: Type.Optional(
            Type.Union([Type.Literal('member'), Type.Literal('admin')], {
              description: 'The role of the user in the group.',
              examples: ['member'],
            }),
          ),
          configurable_permissions: Type.Optional(
            Type.Union([
              Type.Record(
                Type.String(),
                Type.Boolean({
                  description: 'A key value pair of custom permissions.',
                  examples: [true],
                }),
                {
                  description:
                    'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
                  examples: [{ can_run_reports: true }],
                },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupMembershipSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Group memberships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_membership_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupMembershipSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Group memberships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_membership_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          role: Type.Optional(
            Type.Union([Type.Literal('member'), Type.Literal('admin')], {
              description: 'The role of the user in the group.',
              examples: ['member'],
            }),
          ),
          configurable_permissions: Type.Optional(
            Type.Union([
              Type.Record(
                Type.String(),
                Type.Boolean({
                  description: 'A key value pair of custom permissions.',
                  examples: [true],
                }),
                {
                  description:
                    'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
                  examples: [{ can_run_reports: true }],
                },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Group memberships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_membership_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
