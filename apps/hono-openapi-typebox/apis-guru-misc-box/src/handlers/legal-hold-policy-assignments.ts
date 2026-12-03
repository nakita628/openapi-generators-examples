import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  FileVersionLegalHoldsSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentsSchema,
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

export const legalHoldPolicyAssignmentsHandler = new Hono()
  .get(
    '/legal_hold_policy_assignments',
    describeRoute({
      description: 'Retrieves a list of items a legal hold policy has been assigned to.',
      operationId: 'get_legal_hold_policy_assignments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LegalHoldPolicyAssignmentsSchema)),
            },
          },
          description: 'Returns a list of legal hold policy assignments.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List legal hold policy assignments',
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          policy_id: Type.String(),
          assign_to_type: Type.Optional(
            Type.Union([
              Type.Literal('file'),
              Type.Literal('file_version'),
              Type.Literal('folder'),
              Type.Literal('user'),
            ]),
          ),
          assign_to_id: Type.Optional(Type.String()),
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
          fields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_hold_policy_assignments',
    describeRoute({
      description: 'Assign a legal hold to a file, file version, folder, or user.',
      operationId: 'post_legal_hold_policy_assignments',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LegalHoldPolicyAssignmentSchema)),
            },
          },
          description: 'Returns a new legal hold policy assignment.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Assign legal hold policy',
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          assign_to: Type.Object(
            {
              id: Type.String({
                description: 'The ID of item to assign the policy to',
                examples: ['6564564'],
              }),
              type: Type.Union(
                [
                  Type.Literal('file'),
                  Type.Literal('file_version'),
                  Type.Literal('folder'),
                  Type.Literal('user'),
                ],
                { description: 'The type of item to assign the policy to', examples: ['folder'] },
              ),
            },
            { description: 'The item to assign the policy to' },
          ),
          policy_id: Type.String({
            description: 'The ID of the policy to assign.',
            examples: ['123244'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    describeRoute({
      description: 'Retrieve a legal hold policy assignment.',
      operationId: 'get_legal_hold_policy_assignments_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LegalHoldPolicyAssignmentSchema)),
            },
          },
          description: 'Returns a legal hold policy object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get legal hold policy assignment',
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ legal_hold_policy_assignment_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    describeRoute({
      description:
        'Remove a legal hold from an item.\n\nThis is an asynchronous process. The policy will not be\nfully removed yet when the response returns.',
      operationId: 'delete_legal_hold_policy_assignments_id',
      responses: {
        '202': {
          description: 'A blank response is returned if the assignment was\nsuccessfully deleted.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Unassign legal hold policy',
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ legal_hold_policy_assignment_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/file_versions_on_hold',
    describeRoute({
      description:
        'Get a list of previous file versions for a legal hold\nassignment.\n\nIn some cases you may only need the latest file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/files_on_hold` API\ninstead to return any current (latest) versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all files\nheld for this policy ID. Instead, this API will only return past file versions\nheld in the newly developed architecture. The `GET /file_version_legal_holds`\nAPI can be used to fetch current and past versions of files held within the\nlegacy architecture.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
      operationId: 'get_legal_hold_policy_assignments_id_file_versions_on_hold',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FileVersionLegalHoldsSchema)),
            },
          },
          description:
            'Returns the list of previous file versions held under legal hold for a\nspecific legal hold policy assignment.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List previous file versions for legal hold policy assignment',
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ legal_hold_policy_assignment_id: Type.String() })),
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
          fields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/files_on_hold',
    describeRoute({
      description:
        'Get a list of current file versions for a legal hold\nassignment.\n\nIn some cases you may want to get previous file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/file_versions_on_hold`\nAPI instead to return any previous versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions held for this policy ID. Instead, this API will only return the\nlatest file version held in the newly developed architecture. The `GET\n/file_version_legal_holds` API can be used to fetch current and past versions\nof files held within the legacy architecture.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
      operationId: 'get_legal_hold_policy_assignments_id_files_on_hold',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FileVersionLegalHoldsSchema)),
            },
          },
          description:
            'Returns the list of current file versions held under legal hold for a\nspecific legal hold policy assignment.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List current file versions for legal hold policy assignment',
      tags: ['Legal hold policy assignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ legal_hold_policy_assignment_id: Type.String() })),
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
          fields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
