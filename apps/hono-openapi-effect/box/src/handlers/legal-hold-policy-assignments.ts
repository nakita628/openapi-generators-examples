import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ClientErrorSchema,
  FilesOnHoldSchema,
  FileVersionsOnHoldSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentFilterFieldSchema,
  LegalHoldPolicyAssignmentsSchema,
} from '../components'

export const legalHoldPolicyAssignmentsHandler = new Hono()
  .get(
    '/legal_hold_policy_assignments',
    describeRoute({
      operationId: 'get_legal_hold_policy_assignments',
      summary: 'List legal hold policy assignments',
      description: 'Retrieves a list of items a legal hold policy has been assigned to.',
      responses: {
        '200': {
          description: 'Returns a list of legal hold policy assignments.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LegalHoldPolicyAssignmentsSchema)),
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
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
          assign_to_type: Schema.optionalKey(
            Schema.Literals([
              'file',
              'file_version',
              'folder',
              'user',
              'ownership',
              'interactions',
              'metadata_template',
            ]),
          ),
          assign_to_id: Schema.optionalKey(Schema.String),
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
  .post(
    '/legal_hold_policy_assignments',
    describeRoute({
      operationId: 'post_legal_hold_policy_assignments',
      summary: 'Assign legal hold policy',
      description:
        'Assign a legal hold to an item type of: file, file version, folder, user, ownership, interactions, or metadata template.',
      responses: {
        '201': {
          description: 'Returns a new legal hold policy assignment.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LegalHoldPolicyAssignmentSchema)),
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
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String.annotate({
            description: 'The ID of the policy to assign.',
            jsonSchemaExamples: ['123244'],
          }),
          assign_to: Schema.Struct({
            type: Schema.Literals([
              'file',
              'file_version',
              'folder',
              'user',
              'ownership',
              'interactions',
              'metadata_template',
            ]).annotate({
              description: 'The type of item to assign the policy to.',
              jsonSchemaExamples: ['folder'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of item to assign the policy to.',
              jsonSchemaExamples: ['6564564'],
            }),
          }).annotate({ description: 'The item to assign the policy to.' }),
          filter_fields: Schema.optionalKey(
            Schema.Array(LegalHoldPolicyAssignmentFilterFieldSchema).annotate({
              description:
                'List of metadata template field filters. Only required when `assign_to.type` is `metadata_template`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    describeRoute({
      operationId: 'get_legal_hold_policy_assignments_id',
      summary: 'Get legal hold policy assignment',
      description: 'Retrieve a legal hold policy assignment.',
      responses: {
        '200': {
          description: 'Returns a legal hold policy object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LegalHoldPolicyAssignmentSchema)),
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
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ legal_hold_policy_assignment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    describeRoute({
      operationId: 'delete_legal_hold_policy_assignments_id',
      summary: 'Unassign legal hold policy',
      description:
        'Remove a legal hold from an item.\n\nThis is an asynchronous process. The policy will not be\nfully removed yet when the response returns.',
      responses: {
        '202': {
          description: 'A blank response is returned if the assignment was\nsuccessfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ legal_hold_policy_assignment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/files_on_hold',
    describeRoute({
      operationId: 'get_legal_hold_policy_assignments_id_files_on_hold',
      summary: 'List files with current file versions for legal hold policy assignment',
      description:
        'Get a list of files with current file versions for a legal hold\nassignment.\n\nIn some cases you may want to get previous file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/file_versions_on_hold`\nAPI instead to return any previous versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions held for this policy ID. Instead, this API will only return the\nlatest file version held in the newly developed architecture. The `GET\n/file_version_legal_holds` API can be used to fetch current and past versions\nof files held within the legacy architecture.\n\nThis endpoint does not support returning any content that is on hold due to\na Custodian collaborating on a Hub.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
      responses: {
        '200': {
          description:
            'Returns the list of current file versions held under legal hold for a\nspecific legal hold policy assignment.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilesOnHoldSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ legal_hold_policy_assignment_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/file_versions_on_hold',
    describeRoute({
      operationId: 'get_legal_hold_policy_assignments_id_file_versions_on_hold',
      summary: 'List previous file versions for legal hold policy assignment',
      description:
        'Get a list of previous file versions for a legal hold\nassignment.\n\nIn some cases you may only need the latest file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/files_on_hold` API\ninstead to return any current (latest) versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all files\nheld for this policy ID. Instead, this API will only return past file versions\nheld in the newly developed architecture. The `GET /file_version_legal_holds`\nAPI can be used to fetch current and past versions of files held within the\nlegacy architecture.\n\nThis endpoint does not support returning any content that is on hold due to\na Custodian collaborating on a Hub.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
      responses: {
        '200': {
          description:
            'Returns the list of previous file versions held under legal hold for a\nspecific legal hold policy assignment.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileVersionsOnHoldSchema)),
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
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ legal_hold_policy_assignment_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
