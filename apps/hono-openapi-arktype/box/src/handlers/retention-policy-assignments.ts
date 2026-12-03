import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  FilesUnderRetentionSchema,
  RetentionPolicyAssignmentSchema,
} from '../components'

export const retentionPolicyAssignmentsHandler = new Hono()
  .post(
    '/retention_policy_assignments',
    describeRoute({
      operationId: 'post_retention_policy_assignments',
      summary: 'Assign retention policy',
      description: 'Assigns a retention policy to an item.',
      responses: {
        '201': {
          description: 'Returns a new retention policy assignment object.',
          content: { 'application/json': { schema: resolver(RetentionPolicyAssignmentSchema) } },
        },
        '400': {
          description:
            'Returns an error if an `id` is specified while assigning the\nretention policy to an enterprise.\n\nReturns an error if `start_date_field` is present but `assign_to.type`\nis not `metadata_template`\n\nReturns an error if `start_date_field` is present, but belongs to a\ndifferent metadata template than the one specified in `assign_to.id`\n\nReturns an error if `start_date_field` is present, but the\n`retention_policy` has a `retention_length` of "indefinite"\n\nReturns an error if `start_date_field` is present, but cannot be resolved\nto a valid metadata date field.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error if no retention policy with the given `policy_id` exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description:
            'Returns an error if a retention policy of equal or greater length has\nalready been assigned to this item.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policy assignments'],
    }),
    validator(
      'json',
      type({
        policy_id: type('string').describe('The ID of the retention policy to assign.'),
        assign_to: type({
          type: type("'enterprise' | 'folder' | 'metadata_template'").describe(
            'The type of item to assign the policy to.',
          ),
          'id?': type('string | null').describe(
            'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
          ),
        }).describe('The item to assign the policy to.'),
        'filter_fields?': type(
          type({
            'field?': type('string').describe('The metadata attribute key id.'),
            'value?': type('string').describe(
              'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
            ),
          }),
        )
          .array()
          .describe(
            'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
          ),
        'start_date_field?': type('string').describe(
          "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    describeRoute({
      operationId: 'get_retention_policy_assignments_id',
      summary: 'Get retention policy assignment',
      description: 'Retrieves a retention policy assignment.',
      responses: {
        '200': {
          description: 'Returns the retention policy assignment object.',
          content: { 'application/json': { schema: resolver(RetentionPolicyAssignmentSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policy assignments'],
    }),
    validator('param', type({ retention_policy_assignment_id: 'string' })),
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
  .delete(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    describeRoute({
      operationId: 'delete_retention_policy_assignments_id',
      summary: 'Remove retention policy assignment',
      description: 'Removes a retention policy assignment\napplied to content.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the policy assignment\nis successfully deleted.',
        },
        '403': {
          description:
            'Returns an error when the assignment relates to\na retention policy that cannot be modified.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error when the retention policy\nassignment does not exist.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policy assignments'],
    }),
    validator('param', type({ retention_policy_assignment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention',
    describeRoute({
      operationId: 'get_retention_policy_assignments_id_files_under_retention',
      summary: 'Get files under retention',
      description: 'Returns a list of files under retention for a retention policy assignment.',
      responses: {
        '200': {
          description:
            'Returns a list of files under retention that are associated with the\nspecified retention policy assignment.',
          content: { 'application/json': { schema: resolver(FilesUnderRetentionSchema) } },
        },
        '400': {
          description: 'Returns an error if `retention_policy_assignment_id` is not specified.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policy assignments'],
    }),
    validator('param', type({ retention_policy_assignment_id: 'string' })),
    validator(
      'query',
      type({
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
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention',
    describeRoute({
      operationId: 'get_retention_policy_assignments_id_file_versions_under_retention',
      summary: 'Get file versions under retention',
      description:
        'Returns a list of file versions under retention for a retention policy\nassignment.',
      responses: {
        '200': {
          description:
            'Returns a list of file versions under retention that are associated with\nthe specified retention policy assignment.',
          content: { 'application/json': { schema: resolver(FilesUnderRetentionSchema) } },
        },
        '400': {
          description: 'Returns an error if `retention_policy_assignment_id` is not specified.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Retention policy assignments'],
    }),
    validator('param', type({ retention_policy_assignment_id: 'string' })),
    validator(
      'query',
      type({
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
