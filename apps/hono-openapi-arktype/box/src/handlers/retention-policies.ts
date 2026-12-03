import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(RetentionPoliciesSchema) } },
        },
        '400': {
          description: 'Returns a `bad_request` if a non existent `policy_type` was specified.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returns a `not_found` error if the user specified in `created_by_user_id`\ndoes not exist.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policies'],
    }),
    validator(
      'query',
      type({
        'policy_name?': 'string',
        'policy_type?': "'finite' | 'indefinite'",
        'created_by_user_id?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(RetentionPolicySchema) } },
        },
        '400': {
          description:
            'Returns a `bad_request` error when the `retention_length` was\nspecified for an `indefinite` retention policy, an incorrect\n`disposition_action` was set, `max_extension_length` is not allowed for the\ngiven policy type or disposition action, or description exceeds maximum length of\n500 characters.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error if the user does not have the required permissions\nto create a retention policy.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description: 'Returns an error if a retention policy with the given name already exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policies'],
    }),
    validator(
      'json',
      type({
        policy_name: type('string').describe('The name for the retention policy.'),
        'description?': type('string').describe(
          'The additional text description of the retention policy.',
        ),
        policy_type: type("'finite' | 'indefinite'").describe(
          'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
        ),
        disposition_action: type("'permanently_delete' | 'remove_retention'").describe(
          'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
        ),
        'retention_length?': type('string | null | number').describe(
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        ),
        'retention_type?': type("'modifiable' | 'non_modifiable'").describe(
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non_modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
        ),
        'can_owner_extend_retention?': type('boolean').describe(
          'Whether the owner of a file will be allowed to\nextend the retention.',
        ),
        'max_extension_length?': RetentionPolicyMaxExtensionLengthRequestSchema,
        'are_owners_notified?': type('boolean').describe(
          'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
        ),
        'custom_notification_recipients?': type(UserMiniSchema)
          .array()
          .describe(
            'A list of users notified when\nthe retention policy duration is about to end.',
          ),
      }),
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
          content: { 'application/json': { schema: resolver(RetentionPolicySchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policies'],
    }),
    validator('param', type({ retention_policy_id: 'string' })),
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
    '/retention_policies/:retention_policy_id',
    describeRoute({
      operationId: 'put_retention_policies_id',
      summary: 'Update retention policy',
      description: 'Updates a retention policy.',
      responses: {
        '200': {
          description: 'Returns the updated retention policy object.',
          content: { 'application/json': { schema: resolver(RetentionPolicySchema) } },
        },
        '400': {
          description:
            'Returns a `bad_request` if an incorrect\n`disposition_action` was set, `max_extension_length` is not allowed for the\ngiven policy type or disposition action, or description exceeds maximum length of\n500 characters.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error when a user wants to\nshorten the duration of a\nnon-modifiable policy, or to convert\na non-modifiable policy to\na modifiable one.\nNote: Lengthening policy duration\nis allowed.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description: 'Returns an error if a retention policy with the given name already exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policies'],
    }),
    validator('param', type({ retention_policy_id: 'string' })),
    validator(
      'json',
      type({
        'policy_name?': type('string | null').describe('The name for the retention policy.'),
        'description?': type('string | null').describe(
          'The additional text description of the retention policy.',
        ),
        'disposition_action?': type("'permanently_delete' | 'remove_retention'")
          .or(type(type('string').and(/.^/)).or('null'))
          .describe(
            "The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.\nYou can use `null` if you don't want to change `disposition_action`.",
          ),
        'retention_type?': type('string | null').describe(
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
        ),
        'retention_length?': type('string | null | number').describe(
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        ),
        'status?': type('string | null').describe(
          'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
        ),
        'can_owner_extend_retention?': type('boolean | null').describe(
          'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
        ),
        'max_extension_length?': RetentionPolicyMaxExtensionLengthRequestSchema,
        'are_owners_notified?': type('boolean | null').describe(
          'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        ),
        'custom_notification_recipients?': type(type(UserBaseSchema).array())
          .or('null')
          .describe('A list of users notified when the retention duration is about to end.'),
      }),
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
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error if the policy is not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policies'],
    }),
    validator('param', type({ retention_policy_id: 'string' })),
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
          content: { 'application/json': { schema: resolver(RetentionPolicyAssignmentsSchema) } },
        },
        '400': {
          description: 'Returns an error if an unknown `type` is specified.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policy assignments'],
    }),
    validator('param', type({ retention_policy_id: 'string' })),
    validator(
      'query',
      type({
        'type?': "'folder' | 'enterprise' | 'metadata_template'",
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
