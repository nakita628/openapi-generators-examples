import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  FilesUnderRetentionSchema,
  RetentionPolicyAssignmentSchema,
} from '../components'

export const retentionPolicyAssignmentsHandler = new Hono()
  .post(
    '/retention_policy_assignments',
    describeRoute({
      description: 'Assigns a retention policy to an item.',
      operationId: 'post_retention_policy_assignments',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RetentionPolicyAssignmentSchema) } },
          description: 'Returns a new retention policy assignment object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if an `id` is specified while assigning the\nretention policy to an enterprise.\n\nReturns an error if `start_date_field` is present but `assign_to.type`\nis not `metadata_template`\n\nReturns an error if `start_date_field` is present, but belongs to a\ndifferent metadata template than the one specified in `assign_to.id`\n\nReturns an error if `start_date_field` is present, but the\n`retention_policy` has a `retention_length` of "indefinite"\n\nReturns an error if `start_date_field` is present, but cannot be resolved\nto a valid metadata date field.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if no retention policy with the given `policy_id` exists.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if a retention policy of equal or greater length has\nalready been assigned to this item.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Assign retention policy',
      tags: ['Retention policy assignments'],
    }),
    validator(
      'json',
      v.object({
        assign_to: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
              ),
              v.metadata({ examples: ['6564564'] }),
            ),
            type: v.pipe(
              v.picklist(['enterprise', 'folder', 'metadata_template']),
              v.description('The type of item to assign the policy to.'),
              v.metadata({ examples: ['metadata_template'] }),
            ),
          }),
          v.description('The item to assign the policy to'),
        ),
        filter_fields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(
                    v.string(),
                    v.description('The metadata attribute key id.'),
                    v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description(
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    ),
                    v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
            ),
          ),
        ),
        policy_id: v.pipe(
          v.string(),
          v.description('The ID of the retention policy to assign'),
          v.metadata({ examples: ['173463'] }),
        ),
        start_date_field: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
            ),
            v.metadata({ examples: ['upload_date'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    describeRoute({
      description: 'Retrieves a retention policy assignment',
      operationId: 'get_retention_policy_assignments_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RetentionPolicyAssignmentSchema) } },
          description: 'Returns the retention policy assignment object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get retention policy assignment',
      tags: ['Retention policy assignments'],
    }),
    validator('param', v.object({ retention_policy_assignment_id: v.string() })),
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
  .delete(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    describeRoute({
      description: 'Removes a retention policy assignment\napplied to content.',
      operationId: 'delete_retention_policy_assignments_id',
      responses: {
        '204': {
          description:
            'Returns an empty response when the policy assignment\nis successfully deleted.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the assignment relates to\na retention policy that cannot be modified.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error when the retention policy\nassignment does not exist.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove retention policy assignment',
      tags: ['Retention policy assignments'],
    }),
    validator('param', v.object({ retention_policy_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention',
    describeRoute({
      description:
        'Returns a list of file versions under retention for a retention policy\nassignment.',
      operationId: 'get_retention_policy_assignments_id_file_versions_under_retention',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilesUnderRetentionSchema) } },
          description:
            'Returns a list of file versions under retention that are associated with\nthe specified retention policy assignment.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if `retention_policy_assignment_id` is not specified.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get file versions under retention',
      tags: ['Retention policy assignments'],
    }),
    validator('param', v.object({ retention_policy_assignment_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention',
    describeRoute({
      description: 'Returns a list of files under retention for a retention policy assignment.',
      operationId: 'get_retention_policy_assignments_id_files_under_retention',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilesUnderRetentionSchema) } },
          description:
            'Returns a list of files under retention that are associated with the\nspecified retention policy assignment.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if `retention_policy_assignment_id` is not specified.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get files under retention',
      tags: ['Retention policy assignments'],
    }),
    validator('param', v.object({ retention_policy_assignment_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
