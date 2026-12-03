import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(RetentionPoliciesSchema) } },
          description: 'Returns a list retention policies in the enterprise.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns a `bad_request` if a non existent `policy_type` was specified.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the user specified in `created_by_user_id`\ndoes not exist.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List retention policies',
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
      description: 'Creates a retention policy.',
      operationId: 'post_retention_policies',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RetentionPolicySchema) } },
          description: 'Returns a new retention policy object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `bad_request` error with the `retention_length` was\nspecified for a `infinite` retention policy, an incorrect\n`disposition_action` was set, or description exceeds maximum length of\n500 characters.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if a retention policy with the given name already exists',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create retention policy',
      tags: ['Retention policies'],
    }),
    validator(
      'json',
      type({
        'are_owners_notified?': type('true | false').describe(
          'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
        ),
        'can_owner_extend_retention?': type('true | false').describe(
          'Whether the owner of a file will be allowed to\nextend the retention.',
        ),
        'custom_notification_recipients?': type(UserMiniSchema)
          .array()
          .describe(
            'A list of users notified when\nthe retention policy duration is about to end.',
          ),
        'description?': type('string').describe(
          'The additional text description of the retention policy.',
        ),
        disposition_action: type("'permanently_delete' | 'remove_retention'").describe(
          'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
        ),
        policy_name: type('string').describe('The name for the retention policy'),
        policy_type: type("'finite' | 'indefinite'").describe(
          'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
        ),
        'retention_length?': type('string').describe(
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        ),
        'retention_type?': type("'modifiable' | 'non-modifiable'").describe(
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
        ),
      }),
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
          content: { 'application/json': { schema: resolver(RetentionPolicySchema) } },
          description: 'Returns the retention policy object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get retention policy',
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
      description: 'Updates a retention policy.',
      operationId: 'put_retention_policies_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RetentionPolicySchema) } },
          description: 'Returns the updated retention policy object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `bad_request` if an incorrect\n`disposition_action` was set or description exceeds maximum length of\n500 characters.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when a user wants to\nshorten the duration of a\nnon-modifiable policy, or to convert\na non-modifiable policy to\na modifiable one.\nNote: Lengthening policy duration\nis allowed.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if a retention policy with the given name already exists',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update retention policy',
      tags: ['Retention policies'],
    }),
    validator('param', type({ retention_policy_id: 'string' })),
    validator(
      'json',
      type({
        'are_owners_notified?': type('true | false').describe(
          'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        ),
        'can_owner_extend_retention?': type('boolean').describe(
          'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
        ),
        'custom_notification_recipients?': type(UserMiniSchema)
          .array()
          .describe('A list of users notified when the retention duration is about to end.'),
        'description?': type('string').describe(
          'The additional text description of the retention policy.',
        ),
        'disposition_action?': type("'permanently_delete' | 'remove_retention'").describe(
          'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
        ),
        'policy_name?': type('string').describe('The name for the retention policy'),
        'retention_length?': type('string').describe(
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        ),
        'retention_type?': type('string').describe(
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
        ),
        'status?': type('string').describe(
          'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if the policy is non-modifiable or the user does\nnot have the required access to perform the action.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the policy is not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete retention policy',
      tags: ['Retention policies'],
    }),
    validator('param', type({ retention_policy_id: 'string' })),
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
          content: { 'application/json': { schema: resolver(RetentionPolicyAssignmentsSchema) } },
          description:
            'Returns a list of the retention policy assignments associated with the\nspecified retention policy.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if an unknown `type` is specified.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List retention policy assignments',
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
