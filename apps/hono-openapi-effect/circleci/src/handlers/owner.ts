import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DecisionLogSchema))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String),
          build_number: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DecisionSchema)) },
          },
        },
        '400': {
          description: 'The request is malformed\n',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      jsonSchemaExamples: ['context: must be a valid value.'],
                    }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized.'] }),
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      jsonSchemaExamples: ['There was an error processing your request.'],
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
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ input: Schema.String, metadata: Schema.optionalKey(Schema.Struct({})) }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DecisionSettingsSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DecisionSettingsSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(DecisionSettingsSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DecisionLogSchema)) },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      jsonSchemaExamples: ['decision log not found'],
                    }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          decisionID: Schema.String,
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicyBundleSchema)) },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      jsonSchemaExamples: ['decision log not found'],
                    }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          decisionID: Schema.String,
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicyBundleSchema)) },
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
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BundleDiffSchema)) },
          },
        },
        '201': {
          description: 'Policy-Bundle successfully created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BundleDiffSchema)) },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      jsonSchemaExamples: ['http: request payload too large'],
                    }),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BundlePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicySchema)) },
          },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({ jsonSchemaExamples: ['policy not found'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          policyName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
