import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMembershipSchema)),
            },
          },
        },
        '403': {
          description:
            'Returns an error when the user cannot be added\nto a group.\n\n* `forbidden_by_policy`: Adding a user\nto a group is forbidden due to information\nbarrier restrictions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
          user: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the user to add to the group.',
              jsonSchemaExamples: ['1434325'],
            }),
          }).annotate({ description: 'The user to add to the group.' }),
          group: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the group to add the user to.',
              jsonSchemaExamples: ['4545523'],
            }),
          }).annotate({ description: 'The group to add the user to.' }),
          role: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description: 'The role of the user in the group.',
              jsonSchemaExamples: ['member'],
            }),
          ),
          configurable_permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Boolean.annotate({
                  description: 'A key value pair of custom permissions.',
                  jsonSchemaExamples: [true],
                }),
              ),
            ).annotate({
              description:
                'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
              jsonSchemaExamples: [{ can_run_reports: true }],
            }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMembershipSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'put_group_memberships_id',
      summary: 'Update group membership',
      description:
        "Updates a user's group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.",
      responses: {
        '200': {
          description: 'Returns a new group membership object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMembershipSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
          role: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description: 'The role of the user in the group.',
              jsonSchemaExamples: ['member'],
            }),
          ),
          configurable_permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Boolean.annotate({
                  description: 'A key value pair of custom permissions.',
                  jsonSchemaExamples: [true],
                }),
              ),
            ).annotate({
              description:
                'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
              jsonSchemaExamples: [{ can_run_reports: true }],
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Group memberships'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_membership_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
