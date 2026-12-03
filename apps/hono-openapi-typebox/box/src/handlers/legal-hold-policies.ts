import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, LegalHoldPoliciesSchema, LegalHoldPolicySchema } from '../components'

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

export const legalHoldPoliciesHandler = new Hono()
  .get(
    '/legal_hold_policies',
    describeRoute({
      operationId: 'get_legal_hold_policies',
      summary: 'List all legal hold policies',
      description: 'Retrieves a list of legal hold policies that belong to\nan enterprise.',
      responses: {
        '200': {
          description: 'Returns a list of legal hold policies.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegalHoldPoliciesSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          policy_name: Type.Optional(Type.String()),
          fields: Type.Optional(Type.Array(Type.String())),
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
  .post(
    '/legal_hold_policies',
    describeRoute({
      operationId: 'post_legal_hold_policies',
      summary: 'Create legal hold policy',
      description: 'Create a new legal hold policy.',
      responses: {
        '201': {
          description: 'Returns a new legal hold policy object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegalHoldPolicySchema)) },
          },
        },
        '400': {
          description:
            'Returns an error if required parameters are missing,\nor neither `is_ongoing` or filter dates are specified.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description: 'Returns an error if a policy with this name already exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          policy_name: Type.String({
            maxLength: 254,
            description: 'The name of the policy.',
            examples: ['Sales Policy'],
          }),
          description: Type.Optional(
            Type.String({
              maxLength: 500,
              description: 'A description for the policy.',
              examples: ['A custom policy for the sales team'],
            }),
          ),
          filter_started_at: Type.Optional(
            Type.String({
              format: 'date-time',
              maxLength: 500,
              description:
                'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
              examples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          filter_ended_at: Type.Optional(
            Type.String({
              format: 'date-time',
              maxLength: 500,
              description:
                'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
              examples: ['2012-12-18T10:53:43-08:00'],
            }),
          ),
          is_ongoing: Type.Optional(
            Type.Boolean({
              description:
                'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
              examples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      operationId: 'get_legal_hold_policies_id',
      summary: 'Get legal hold policy',
      description: 'Retrieve a legal hold policy.',
      responses: {
        '200': {
          description: 'Returns a legal hold policy object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegalHoldPolicySchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ legal_hold_policy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      operationId: 'put_legal_hold_policies_id',
      summary: 'Update legal hold policy',
      description: 'Update legal hold policy.',
      responses: {
        '200': {
          description: 'Returns a new legal hold policy object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegalHoldPolicySchema)) },
          },
        },
        '409': {
          description: 'Returns an error if a policy with this name already exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ legal_hold_policy_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          policy_name: Type.Optional(
            Type.String({
              maxLength: 254,
              description: 'The name of the policy.',
              examples: ['Sales Policy'],
            }),
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 500,
              description: 'A description for the policy.',
              examples: ['A custom policy for the sales team'],
            }),
          ),
          release_notes: Type.Optional(
            Type.String({
              maxLength: 500,
              description: 'Notes around why the policy was released.',
              examples: ['Required for GDPR'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policies/:legal_hold_policy_id',
    describeRoute({
      operationId: 'delete_legal_hold_policies_id',
      summary: 'Remove legal hold policy',
      description:
        'Delete an existing legal hold policy.\n\nThis is an asynchronous process. The policy will not be\nfully deleted yet when the response returns.',
      responses: {
        '202': {
          description: 'A blank response is returned if the policy was\nsuccessfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Legal hold policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ legal_hold_policy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
