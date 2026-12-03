import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMembershipSchema)),
            },
          },
          description: 'Returns a new group membership object.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the user cannot be added\nto a group.\n\n* `forbidden_by_policy`: Adding a user\nto a group is forbidden due to information\nbarrier restrictions.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add user to group',
      tags: ['Group memberships'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configurable_permissions: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Boolean.annotate({
                description: 'A key value pair of custom permissions.',
                jsonSchemaExamples: [true],
              }),
            ).annotate({
              description:
                'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
              jsonSchemaExamples: [{ can_run_reports: true }],
            }),
          ),
          group: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the group to add the user to',
              jsonSchemaExamples: ['4545523'],
            }),
          }).annotate({ description: 'The group to add the user to.' }),
          role: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description: 'The role of the user in the group.',
              jsonSchemaExamples: ['member'],
            }),
          ),
          user: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the user to add to the group',
              jsonSchemaExamples: ['1434325'],
            }),
          }).annotate({ description: 'The user to add to the group.' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMembershipSchema)),
            },
          },
          description: 'Returns the group membership object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get group membership',
      tags: ['Group memberships'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_membership_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMembershipSchema)),
            },
          },
          description: 'Returns a new group membership object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update group membership',
      tags: ['Group memberships'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_membership_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configurable_permissions: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Boolean.annotate({
                description: 'A key value pair of custom permissions.',
                jsonSchemaExamples: [true],
              }),
            ).annotate({
              description:
                'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
              jsonSchemaExamples: [{ can_run_reports: true }],
            }),
          ),
          role: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description: 'The role of the user in the group.',
              jsonSchemaExamples: ['member'],
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove user from group',
      tags: ['Group memberships'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_membership_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
