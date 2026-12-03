import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ClientErrorSchema,
  RetentionPoliciesSchema,
  RetentionPolicySchema,
  RetentionPolicyAssignmentsSchema,
  RetentionPolicyMaxExtensionLengthRequestSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../components'

export const retentionPoliciesHandler = new Hono()
  .get(
    '/retention_policies',
    describeRoute({
      operationId: 'get_retention_policies',
      summary: 'List retention policies',
      description: 'Retrieves all of the retention policies for an enterprise.',
      responses: {
        '200': {
          description: 'Returns a list retention policies in the enterprise.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPoliciesSchema)),
            },
          },
        },
        '400': {
          description: 'Returns a `bad_request` if a non existent `policy_type` was specified.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the user specified in `created_by_user_id`\ndoes not exist.',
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
      tags: ['Retention policies'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_name: Schema.optionalKey(Schema.String),
          policy_type: Schema.optionalKey(Schema.Literals(['finite', 'indefinite'])),
          created_by_user_id: Schema.optionalKey(Schema.String),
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
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/retention_policies',
    describeRoute({
      operationId: 'post_retention_policies',
      summary: 'Create retention policy',
      description: 'Creates a retention policy.',
      responses: {
        '201': {
          description: 'Returns a new retention policy object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPolicySchema)),
            },
          },
        },
        '400': {
          description:
            'Returns a `bad_request` error when the `retention_length` was\nspecified for an `indefinite` retention policy, an incorrect\n`disposition_action` was set, `max_extension_length` is not allowed for the\ngiven policy type or disposition action, or description exceeds maximum length of\n500 characters.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error if the user does not have the required permissions\nto create a retention policy.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description: 'Returns an error if a retention policy with the given name already exists.',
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
      tags: ['Retention policies'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_name: Schema.String.annotate({
            description: 'The name for the retention policy.',
            jsonSchemaExamples: ['Some Policy Name'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The additional text description of the retention policy.',
              jsonSchemaExamples: ['Policy to retain all reports for at least one month'],
            }),
          ),
          policy_type: Schema.Literals(['finite', 'indefinite']).annotate({
            description:
              'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
            jsonSchemaExamples: ['finite'],
          }),
          disposition_action: Schema.Literals(['permanently_delete', 'remove_retention']).annotate({
            description:
              'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
            jsonSchemaExamples: ['permanently_delete'],
          }),
          retention_length: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.String), Schema.Number]).annotate({
              description:
                'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
              jsonSchemaExamples: ['365'],
            }),
          ),
          retention_type: Schema.optionalKey(
            Schema.Literals(['modifiable', 'non_modifiable']).annotate({
              description:
                'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non_modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
              jsonSchemaExamples: ['modifiable'],
            }),
          ),
          can_owner_extend_retention: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the owner of a file will be allowed to\nextend the retention.',
              jsonSchemaExamples: [true],
            }),
          ),
          max_extension_length: Schema.optionalKey(RetentionPolicyMaxExtensionLengthRequestSchema),
          are_owners_notified: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_notification_recipients: Schema.optionalKey(
            Schema.Array(UserMiniSchema).annotate({
              description:
                'A list of users notified when\nthe retention policy duration is about to end.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policies/:retention_policy_id',
    describeRoute({
      operationId: 'get_retention_policies_id',
      summary: 'Get retention policy',
      description: 'Retrieves a retention policy.',
      responses: {
        '200': {
          description: 'Returns the retention policy object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPolicySchema)),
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
      tags: ['Retention policies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_id: Schema.String })),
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
    '/retention_policies/:retention_policy_id',
    describeRoute({
      operationId: 'put_retention_policies_id',
      summary: 'Update retention policy',
      description: 'Updates a retention policy.',
      responses: {
        '200': {
          description: 'Returns the updated retention policy object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPolicySchema)),
            },
          },
        },
        '400': {
          description:
            'Returns a `bad_request` if an incorrect\n`disposition_action` was set, `max_extension_length` is not allowed for the\ngiven policy type or disposition action, or description exceeds maximum length of\n500 characters.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when a user wants to\nshorten the duration of a\nnon-modifiable policy, or to convert\na non-modifiable policy to\na modifiable one.\nNote: Lengthening policy duration\nis allowed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description: 'Returns an error if a retention policy with the given name already exists.',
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
      tags: ['Retention policies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name for the retention policy.',
              jsonSchemaExamples: ['Some Policy Name'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The additional text description of the retention policy.',
              jsonSchemaExamples: ['Policy to retain all reports for at least one month'],
            }),
          ),
          disposition_action: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['permanently_delete', 'remove_retention']),
              Schema.NullOr(Schema.String.check(Schema.isPattern(/.^/))),
            ]).annotate({
              description:
                "The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.\nYou can use `null` if you don't want to change `disposition_action`.",
              jsonSchemaExamples: ['permanently_delete'],
            }),
          ),
          retention_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
              jsonSchemaExamples: ['non-modifiable'],
            }),
          ),
          retention_length: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.String), Schema.Number]).annotate({
              description:
                'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
              jsonSchemaExamples: ['365'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
              jsonSchemaExamples: ['retired'],
            }),
          ),
          can_owner_extend_retention: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
              jsonSchemaExamples: [false],
            }),
          ),
          max_extension_length: Schema.optionalKey(RetentionPolicyMaxExtensionLengthRequestSchema),
          are_owners_notified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
              jsonSchemaExamples: [false],
            }),
          ),
          custom_notification_recipients: Schema.optionalKey(
            Schema.NullOr(Schema.Array(UserBaseSchema)).annotate({
              description: 'A list of users notified when the retention duration is about to end.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/retention_policies/:retention_policy_id',
    describeRoute({
      operationId: 'delete_retention_policies_id',
      summary: 'Delete retention policy',
      description: 'Permanently deletes a retention policy.',
      responses: {
        '204': { description: 'Returns an empty response when the policy has been deleted.' },
        '403': {
          description:
            'Returns an error if the policy is non-modifiable or the user does\nnot have the required access to perform the action.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the policy is not found.',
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
      tags: ['Retention policies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policies/:retention_policy_id/assignments',
    describeRoute({
      operationId: 'get_retention_policies_id_assignments',
      summary: 'List retention policy assignments',
      description:
        'Returns a list of all retention policy assignments associated with a specified\nretention policy.',
      responses: {
        '200': {
          description:
            'Returns a list of the retention policy assignments associated with the\nspecified retention policy.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPolicyAssignmentsSchema)),
            },
          },
        },
        '400': {
          description: 'Returns an error if an unknown `type` is specified.',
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
      tags: ['Retention policy assignments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['folder', 'enterprise', 'metadata_template'])),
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
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
