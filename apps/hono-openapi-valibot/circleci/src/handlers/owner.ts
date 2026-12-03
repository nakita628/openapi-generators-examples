import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(DecisionLogSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator('param', v.object({ ownerID: v.string(), context: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.string(),
          after: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          branch: v.string(),
          project_id: v.string(),
          build_number: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(DecisionSchema) } },
        },
        '400': {
          description: 'The request is malformed\n',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['context: must be a valid value.'] }),
                  ),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'The request is unauthorized\n',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized.'] })),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Something unexpected happened on the server.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['There was an error processing your request.'] }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ ownerID: v.string(), context: v.string() })),
    validator('json', v.object({ input: v.string(), metadata: v.optional(v.object({})) })),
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
          content: { 'application/json': { schema: resolver(DecisionSettingsSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator('param', v.object({ ownerID: v.string(), context: v.string() })),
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
          content: { 'application/json': { schema: resolver(DecisionSettingsSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator('param', v.object({ ownerID: v.string(), context: v.string() })),
    validator('json', DecisionSettingsSchema),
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
          content: { 'application/json': { schema: resolver(DecisionLogSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description: 'There was no decision log found for given decision_id, and owner_id.\n',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(v.string(), v.metadata({ examples: ['decision log not found'] })),
                }),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }),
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
          content: { 'application/json': { schema: resolver(PolicyBundleSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description: 'There was no decision log found for given decision_id, and owner_id.\n',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(v.string(), v.metadata({ examples: ['decision log not found'] })),
                }),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }),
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
          content: { 'application/json': { schema: resolver(PolicyBundleSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator('param', v.object({ ownerID: v.string(), context: v.string() })),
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
          content: { 'application/json': { schema: resolver(BundleDiffSchema) } },
        },
        '201': {
          description: 'Policy-Bundle successfully created.',
          content: { 'application/json': { schema: resolver(BundleDiffSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': {
          description: 'The request exceeds the maximum payload size for policy bundles ~2.5Mib\n',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['http: request payload too large'] }),
                  ),
                }),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator('param', v.object({ ownerID: v.string(), context: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          dry: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', BundlePayloadSchema),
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
          content: { 'application/json': { schema: resolver(PolicySchema) } },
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
                v.object({
                  error: v.pipe(v.string(), v.metadata({ examples: ['policy not found'] })),
                }),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({ ownerID: v.string(), context: v.string(), policyName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
