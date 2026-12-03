import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        policy_id: z
          .string()
          .meta({ description: 'The ID of the retention policy to assign.', examples: ['173463'] }),
        assign_to: z
          .object({
            type: z
              .enum(['enterprise', 'folder', 'metadata_template'])
              .meta({
                description: 'The type of item to assign the policy to.',
                examples: ['metadata_template'],
              }),
            id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                examples: ['6564564'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The item to assign the policy to.' }),
        filter_fields: z
          .array(
            z.object({
              field: z
                .string()
                .meta({
                  description: 'The metadata attribute key id.',
                  examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                  examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
          })
          .exactOptional(),
        start_date_field: z
          .string()
          .meta({
            description:
              "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
            examples: ['upload_date'],
          })
          .exactOptional(),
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
    validator('param', z.object({ retention_policy_assignment_id: z.string() })),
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
    validator('param', z.object({ retention_policy_assignment_id: z.string() })),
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
    validator('param', z.object({ retention_policy_assignment_id: z.string() })),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
    validator('param', z.object({ retention_policy_assignment_id: z.string() })),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
