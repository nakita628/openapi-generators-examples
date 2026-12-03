import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ClientErrorSchema,
  RetentionPoliciesSchema,
  RetentionPolicySchema,
  RetentionPolicyAssignmentsSchema,
  UserMiniSchema,
} from '../components'

export const retentionPoliciesHandler = new Hono()
  .get(
    '/retention_policies',
    describeRoute({
      description: 'Retrieves all of the retention policies for an enterprise.',
      operationId: 'get_retention_policies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPoliciesSchema)),
            },
          },
          description: 'Returns a list retention policies in the enterprise.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns a `bad_request` if a non existent `policy_type` was specified.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the user specified in `created_by_user_id`\ndoes not exist.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List retention policies',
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
      description: 'Creates a retention policy.',
      operationId: 'post_retention_policies',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPolicySchema)),
            },
          },
          description: 'Returns a new retention policy object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `bad_request` error with the `retention_length` was\nspecified for a `infinite` retention policy, an incorrect\n`disposition_action` was set, or description exceeds maximum length of\n500 characters.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if a retention policy with the given name already exists',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create retention policy',
      tags: ['Retention policies'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          are_owners_notified: Schema.optionalKey(
            Schema.Literals([true, false]).annotate({
              description:
                'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_owner_extend_retention: Schema.optionalKey(
            Schema.Literals([true, false]).annotate({
              description: 'Whether the owner of a file will be allowed to\nextend the retention.',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_notification_recipients: Schema.optionalKey(
            Schema.Array(UserMiniSchema).annotate({
              description:
                'A list of users notified when\nthe retention policy duration is about to end.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The additional text description of the retention policy.',
              jsonSchemaExamples: ['Policy to retain all reports for at least one month'],
            }),
          ),
          disposition_action: Schema.Literals(['permanently_delete', 'remove_retention']).annotate({
            description:
              'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
            jsonSchemaExamples: ['permanently_delete'],
          }),
          policy_name: Schema.String.annotate({
            description: 'The name for the retention policy',
            jsonSchemaExamples: ['Some Policy Name'],
          }),
          policy_type: Schema.Literals(['finite', 'indefinite']).annotate({
            description:
              'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
            jsonSchemaExamples: ['finite'],
          }),
          retention_length: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
              jsonSchemaExamples: ['365'],
            }),
          ),
          retention_type: Schema.optionalKey(
            Schema.Literals(['modifiable', 'non-modifiable']).annotate({
              description:
                'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
              jsonSchemaExamples: ['modifiable'],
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
      description: 'Retrieves a retention policy.',
      operationId: 'get_retention_policies_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPolicySchema)),
            },
          },
          description: 'Returns the retention policy object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get retention policy',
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
      description: 'Updates a retention policy.',
      operationId: 'put_retention_policies_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPolicySchema)),
            },
          },
          description: 'Returns the updated retention policy object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `bad_request` if an incorrect\n`disposition_action` was set or description exceeds maximum length of\n500 characters.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when a user wants to\nshorten the duration of a\nnon-modifiable policy, or to convert\na non-modifiable policy to\na modifiable one.\nNote: Lengthening policy duration\nis allowed.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if a retention policy with the given name already exists',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update retention policy',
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
          are_owners_notified: Schema.optionalKey(
            Schema.Literals([true, false]).annotate({
              description:
                'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
              jsonSchemaExamples: [false],
            }),
          ),
          can_owner_extend_retention: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
              jsonSchemaExamples: [false],
            }),
          ),
          custom_notification_recipients: Schema.optionalKey(
            Schema.Array(UserMiniSchema).annotate({
              description: 'A list of users notified when the retention duration is about to end.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The additional text description of the retention policy.',
              jsonSchemaExamples: ['Policy to retain all reports for at least one month'],
            }),
          ),
          disposition_action: Schema.optionalKey(
            Schema.Literals(['permanently_delete', 'remove_retention']).annotate({
              description:
                'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
              jsonSchemaExamples: ['permanently_delete'],
            }),
          ),
          policy_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name for the retention policy',
              jsonSchemaExamples: ['Some Policy Name'],
            }),
          ),
          retention_length: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
              jsonSchemaExamples: ['365'],
            }),
          ),
          retention_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
              jsonSchemaExamples: ['non-modifiable'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
              jsonSchemaExamples: ['retired'],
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
      description: 'Permanently deletes a retention policy.',
      operationId: 'delete_retention_policies_id',
      responses: {
        '204': { description: 'Returns an empty response when the policy has been deleted.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the policy is non-modifiable or the user does\nnot have the required access to perform the action.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the policy is not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete retention policy',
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
      description:
        'Returns a list of all retention policy assignments associated with a specified\nretention policy.',
      operationId: 'get_retention_policies_id_assignments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPolicyAssignmentsSchema)),
            },
          },
          description:
            'Returns a list of the retention policy assignments associated with the\nspecified retention policy.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if an unknown `type` is specified.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List retention policy assignments',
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
