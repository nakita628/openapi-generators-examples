import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  FilesUnderRetentionSchema,
  RetentionPolicyAssignmentSchema,
} from '../components'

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

export const retentionPolicyAssignmentsHandler = new Hono()
  .post(
    '/retention_policy_assignments',
    describeRoute({
      description: 'Assigns a retention policy to an item.',
      operationId: 'post_retention_policy_assignments',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetentionPolicyAssignmentSchema)),
            },
          },
          description: 'Returns a new retention policy assignment object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if an `id` is specified while assigning the\nretention policy to an enterprise.\n\nReturns an error if `start_date_field` is present but `assign_to.type`\nis not `metadata_template`\n\nReturns an error if `start_date_field` is present, but belongs to a\ndifferent metadata template than the one specified in `assign_to.id`\n\nReturns an error if `start_date_field` is present, but the\n`retention_policy` has a `retention_length` of "indefinite"\n\nReturns an error if `start_date_field` is present, but cannot be resolved\nto a valid metadata date field.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if no retention policy with the given `policy_id` exists.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if a retention policy of equal or greater length has\nalready been assigned to this item.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Assign retention policy',
      tags: ['Retention policy assignments'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          assign_to: Type.Object(
            {
              id: Type.String({
                description:
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                examples: ['6564564'],
              }),
              type: Type.Union(
                [
                  Type.Literal('enterprise'),
                  Type.Literal('folder'),
                  Type.Literal('metadata_template'),
                ],
                {
                  description: 'The type of item to assign the policy to.',
                  examples: ['metadata_template'],
                },
              ),
            },
            { description: 'The item to assign the policy to' },
          ),
          filter_fields: Type.Optional(
            Type.Array(
              Type.Object({
                field: Type.Optional(
                  Type.String({
                    description: 'The metadata attribute key id.',
                    examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                  }),
                ),
                value: Type.Optional(
                  Type.String({
                    description:
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                  }),
                ),
              }),
              {
                description:
                  'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
              },
            ),
          ),
          policy_id: Type.String({
            description: 'The ID of the retention policy to assign',
            examples: ['173463'],
          }),
          start_date_field: Type.Optional(
            Type.String({
              description:
                "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
              examples: ['upload_date'],
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetentionPolicyAssignmentSchema)),
            },
          },
          description: 'Returns the retention policy assignment object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get retention policy assignment',
      tags: ['Retention policy assignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ retention_policy_assignment_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the assignment relates to\na retention policy that cannot be modified.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error when the retention policy\nassignment does not exist.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove retention policy assignment',
      tags: ['Retention policy assignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ retention_policy_assignment_id: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FilesUnderRetentionSchema)) },
          },
          description:
            'Returns a list of file versions under retention that are associated with\nthe specified retention policy assignment.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if `retention_policy_assignment_id` is not specified.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get file versions under retention',
      tags: ['Retention policy assignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ retention_policy_assignment_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FilesUnderRetentionSchema)) },
          },
          description:
            'Returns a list of files under retention that are associated with the\nspecified retention policy assignment.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if `retention_policy_assignment_id` is not specified.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get files under retention',
      tags: ['Retention policy assignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ retention_policy_assignment_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
