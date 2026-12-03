import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BundleDiffSchema,
  BundlePayloadSchema,
  DecisionSchema,
  DecisionLogSchema,
  DecisionSettingsSchema,
  PolicySchema,
  PolicyBundleSchema,
  BadRequestResponse,
  ForbiddenResponse,
  UnauthorizedResponse,
  UnexpectedServerErrorResponse,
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

export const ownerHandler = new Hono()
  .get(
    '/owner/:ownerID/context/:context/decision',
    describeRoute({
      tags: ['Policy Management'],
      summary: "Retrieves the owner's decision audit logs.",
      description:
        "This endpoint will return a list of decision audit logs that were made using this owner's policies.",
      operationId: 'GetDecisionLogs',
      responses: {
        '200': {
          description: 'Decision logs successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DecisionLogSchema))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ownerID: Type.String(), context: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.String()),
          after: Type.Optional(Type.String({ format: 'date-time' })),
          before: Type.Optional(Type.String({ format: 'date-time' })),
          branch: Type.Optional(Type.String()),
          project_id: Type.Optional(Type.String()),
          build_number: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/owner/:ownerID/context/:context/decision',
    describeRoute({
      tags: ['Policy Management'],
      summary: 'Makes a decision',
      description:
        "This endpoint will evaluate input data (config+metadata) against owner's stored policies and return a decision.",
      operationId: 'MakeDecision',
      responses: {
        '200': {
          description:
            'Decision rendered by applying the policy against the provided data. Response will be modeled by the data and rego processed.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DecisionSchema)) } },
        },
        '400': {
          description: 'The request is malformed\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({ examples: ['context: must be a valid value.'] }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'The request is unauthorized\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ error: Type.String({ examples: ['Unauthorized.'] }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Something unexpected happened on the server.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      examples: ['There was an error processing your request.'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ownerID: Type.String(), context: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ input: Type.String(), metadata: Type.Optional(Type.Object({})) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/settings',
    describeRoute({
      tags: ['Policy Management'],
      summary: 'Get the decision settings',
      description:
        'This endpoint retrieves the current decision settings (eg enable/disable policy evaluation)',
      operationId: 'GetDecisionSettings',
      responses: {
        '200': {
          description: 'Decision settings successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DecisionSettingsSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ownerID: Type.String(), context: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/owner/:ownerID/context/:context/decision/settings',
    describeRoute({
      tags: ['Policy Management'],
      summary: 'Set the decision settings',
      description:
        'This endpoint allows modifying decision settings (eg enable/disable policy evaluation)',
      operationId: 'SetDecisionSettings',
      responses: {
        '200': {
          description: 'Decision settings successfully set.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DecisionSettingsSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ownerID: Type.String(), context: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(DecisionSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID',
    describeRoute({
      tags: ['Policy Management'],
      summary: "Retrieves the owner's decision audit log by given decisionID",
      description: 'This endpoint will retrieve a decision for a given decision log ID',
      operationId: 'GetDecisionLog',
      responses: {
        '200': {
          description: 'Decision log successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DecisionLogSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description: 'There was no decision log found for given decision_id, and owner_id.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ error: Type.String({ examples: ['decision log not found'] }) }),
                ),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ ownerID: Type.String(), context: Type.String(), decisionID: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID/policy-bundle',
    describeRoute({
      tags: ['Policy Management'],
      summary: 'Retrieves Policy Bundle for a given decision log ID',
      description: 'This endpoint will retrieve a policy bundle for a given decision log ID',
      operationId: 'GetDecisionLogPolicyBundle',
      responses: {
        '200': {
          description: 'Policy-Bundle retrieved successfully for given decision log ID',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBundleSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description: 'There was no decision log found for given decision_id, and owner_id.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ error: Type.String({ examples: ['decision log not found'] }) }),
                ),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ ownerID: Type.String(), context: Type.String(), decisionID: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle',
    describeRoute({
      tags: ['Policy Management'],
      summary: 'Retrieves Policy Bundle',
      description: 'This endpoint will retrieve a policy bundle',
      operationId: 'GetPolicyBundle',
      responses: {
        '200': {
          description: 'Policy-Bundle retrieved successfully.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBundleSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ownerID: Type.String(), context: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/owner/:ownerID/context/:context/policy-bundle',
    describeRoute({
      tags: ['Policy Management'],
      summary: 'Creates policy bundle for the context',
      description:
        'This endpoint replaces the current policy bundle with the provided policy bundle',
      operationId: 'CreatePolicyBundle',
      responses: {
        '200': {
          description: 'Policy-Bundle diff successfully returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BundleDiffSchema)) },
          },
        },
        '201': {
          description: 'Policy-Bundle successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BundleDiffSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': {
          description: 'The request exceeds the maximum payload size for policy bundles ~2.5Mib\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({ examples: ['http: request payload too large'] }),
                  }),
                ),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ownerID: Type.String(), context: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dry: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BundlePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle/:policyName',
    describeRoute({
      tags: ['Policy Management'],
      summary: 'Retrieves a policy document',
      description: 'This endpoint will retrieve a policy document.',
      operationId: 'GetPolicyDocument',
      responses: {
        '200': {
          description: 'Policy retrieved successfully.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PolicySchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            'There was no policy that was found with the given owner_id and policy name.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ error: Type.String({ examples: ['policy not found'] }) }),
                ),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ ownerID: Type.String(), context: Type.String(), policyName: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
