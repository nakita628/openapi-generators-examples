import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(DecisionLogSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator('param', z.object({ ownerID: z.string(), context: z.string() })),
    validator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        branch: z.string().exactOptional(),
        project_id: z.string().exactOptional(),
        build_number: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
                z.object({
                  error: z.string().meta({ examples: ['context: must be a valid value.'] }),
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
                z.object({ error: z.string().meta({ examples: ['Unauthorized.'] }) }),
              ),
            },
          },
        },
        '500': {
          description: 'Something unexpected happened on the server.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['There was an error processing your request.'] }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ ownerID: z.string(), context: z.string() })),
    validator('json', z.object({ input: z.string(), metadata: z.object({}).exactOptional() })),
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
    validator('param', z.object({ ownerID: z.string(), context: z.string() })),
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
    validator('param', z.object({ ownerID: z.string(), context: z.string() })),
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
                z.object({ error: z.string().meta({ examples: ['decision log not found'] }) }),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }),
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
                z.object({ error: z.string().meta({ examples: ['decision log not found'] }) }),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }),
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
    validator('param', z.object({ ownerID: z.string(), context: z.string() })),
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
                z.object({
                  error: z.string().meta({ examples: ['http: request payload too large'] }),
                }),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator('param', z.object({ ownerID: z.string(), context: z.string() })),
    validator('query', z.object({ dry: z.stringbool().exactOptional() })),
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
                z.object({ error: z.string().meta({ examples: ['policy not found'] }) }),
              ),
            },
          },
        },
        '500': UnexpectedServerErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ ownerID: z.string(), context: z.string(), policyName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
