import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AbstractPolicyRepresentationSchema,
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  CertificateRepresentationSchema,
  ClientInitialAccessCreatePresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientPoliciesRepresentationSchema,
  ClientProfilesRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  ClientTypesRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  ConfigPropertyRepresentationSchema,
  CredentialRepresentationSchema,
  ErrorRepresentationSchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IDTokenSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderMapperTypeRepresentationSchema,
  IdentityProviderRepresentationSchema,
  KeyStoreConfigSchema,
  KeysMetadataRepresentationSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  MemberRepresentationSchema,
  MembershipTypeSchema,
  OrganizationIdentityProviderLinkRepresentationSchema,
  OrganizationInvitationRepresentationSchema,
  OrganizationRepresentationSchema,
  PolicyEvaluationRequestSchema,
  PolicyEvaluationResponseSchema,
  PolicyProviderRepresentationSchema,
  PolicyRepresentationSchema,
  ProtocolMapperEvaluationRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionConfigInfoRepresentationSchema,
  RequiredActionConfigRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationSchema,
  SamlExampleResponseSchema,
  ScopeRepresentationSchema,
  UPConfigSchema,
  UserProfileMetadataSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
  WorkflowRepresentationSchema,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/realms',
    describeRoute({
      tags: ['Realms Admin'],
      summary:
        'Get accessible realms Returns a list of accessible realms. The list is filtered based on what realms the caller is allowed to view.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RealmRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Import a realm. Imports a realm from a full representation of that realm.',
      description: 'Realm name must be unique.',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('json', v.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm',
    describeRoute({
      tags: ['Realms Admin'],
      summary:
        'Get the top-level representation of the realm It will not include nested information like User and Client representations.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RealmRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm',
    describeRoute({
      tags: ['Realms Admin'],
      summary:
        'Update the top-level information of the realm Any user, roles or client information in the representation will be ignored.',
      description: 'This will only update top-level attributes of the realm.',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', RealmRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Delete the realm',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/admin-events',
    describeRoute({
      tags: ['Realms Admin'],
      summary:
        'Get admin events Returns all admin events, or filters events based on URL query parameters listed here',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(AdminEventRepresentationSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          authClient: v.string(),
          authIpAddress: v.string(),
          authRealm: v.string(),
          authUser: v.string(),
          dateFrom: v.string(),
          dateTo: v.string(),
          direction: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          operationTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          resourcePath: v.string(),
          resourceTypes: v.pipe(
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
    '/admin/realms/:realm/admin-events',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Delete all admin events',
      responses: { '204': { description: 'No Content' }, '403': { description: 'Forbidden' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users',
    describeRoute({
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for all users This can release temporary disabled users',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    describeRoute({
      tags: ['Attack Detection'],
      summary: 'Get status of a username in brute force detection',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.record(v.string(), v.any())) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    describeRoute({
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for the user This can release temporary disabled user',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/authenticator-providers',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get authenticator providers Returns a stream of authenticator providers.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(v.record(v.string(), v.any()))) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/client-authenticator-providers',
    describeRoute({
      tags: ['Authentication Management'],
      summary:
        'Get client authenticator providers Returns a stream of client authenticator providers.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(v.record(v.string(), v.any()))) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/config',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Create new authenticator configuration',
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
      deprecated: true,
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config-description/:providerId',
    describeRoute({
      tags: ['Authentication Management'],
      summary: "Get authenticator provider's configuration description",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AuthenticatorConfigInfoRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config/:id',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get authenticator configuration',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AuthenticatorConfigRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/config/:id',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Update authenticator configuration',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/config/:id',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Delete authenticator configuration',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution',
      responses: { '201': { description: 'Created' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', AuthenticationExecutionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get Single Execution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AuthenticationExecutionRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/executions/:executionId',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Delete execution',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/config',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Update execution with new configuration',
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    validator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId/config/:id',
    describeRoute({
      tags: ['Authentication Management'],
      summary: "Get execution's configuration",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AuthenticatorConfigRepresentationSchema) },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/lower-priority',
    describeRoute({
      tags: ['Authentication Management'],
      summary: "Lower execution's priority",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/raise-priority',
    describeRoute({
      tags: ['Authentication Management'],
      summary: "Raise execution's priority",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get authentication flows Returns a stream of authentication flows.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.array(AuthenticationFlowRepresentationSchema)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Create a new authentication flow',
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/copy',
    describeRoute({
      tags: ['Authentication Management'],
      summary:
        "Copy existing authentication flow under a new name The new name is given as 'newName' attribute of the passed JSON object",
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    validator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get authentication executions for a flow',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.array(AuthenticationExecutionInfoRepresentationSchema)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Update authentication executions of a Flow',
      responses: { '204': { description: 'No Content' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    validator('json', AuthenticationExecutionInfoRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/execution',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution to a flow',
      responses: { '201': { description: 'Created' } },
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    validator('json', v.record(v.string(), v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/flow',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Add new flow with new execution to existing flow',
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    validator('json', v.record(v.string(), v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:id',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get authentication flow for id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AuthenticationFlowRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:id',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Update an authentication flow',
      responses: { '204': { description: 'No Content' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/flows/:id',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Delete an authentication flow',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-action-providers',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get form action providers Returns a stream of form action providers.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(v.record(v.string(), v.any()))) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-providers',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get form providers Returns a stream of form providers.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(v.record(v.string(), v.any()))) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/per-client-config-description',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get configuration descriptions for all clients',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.record(v.string(), v.array(ConfigPropertyRepresentationSchema))),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/register-required-action',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Register a new required actions',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get required actions Returns a stream of required actions.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.array(RequiredActionProviderRepresentationSchema)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get required action for alias',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RequiredActionProviderRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Update required action',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', RequiredActionProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Delete required action',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get RequiredAction configuration',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RequiredActionConfigRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Update RequiredAction configuration',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', RequiredActionConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Delete RequiredAction configuration',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config-description',
    describeRoute({
      tags: ['Authentication Management'],
      summary: 'Get RequiredAction provider configuration description',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RequiredActionConfigInfoRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/lower-priority',
    describeRoute({
      tags: ['Authentication Management'],
      summary: "Lower required action's priority",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/raise-priority',
    describeRoute({
      tags: ['Authentication Management'],
      summary: "Raise required action's priority",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/unregistered-required-actions',
    describeRoute({
      tags: ['Authentication Management'],
      summary:
        'Get unregistered required actions Returns a stream of unregistered required actions.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(v.record(v.string(), v.string()))) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-description-converter',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Base path for importing clients under this realm.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ClientRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/policies',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ClientPoliciesRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'include-global-policies': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-policies/policies',
    describeRoute({ tags: ['Realms Admin'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientPoliciesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/profiles',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ClientProfilesRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'include-global-profiles': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-policies/profiles',
    describeRoute({ tags: ['Realms Admin'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientProfilesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-registration-policy/providers',
    describeRoute({
      tags: ['Client Registration Policy'],
      summary: 'Base path for retrieve providers with the configProperties properly filled',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ComponentTypeRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes',
    describeRoute({
      tags: ['Client Scopes'],
      summary:
        'Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes',
    describeRoute({
      tags: ['Client Scopes'],
      summary: 'Create a new client scope Client Scope’s name must be unique!',
      responses: {
        '201': { description: 'Created' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    describeRoute({
      tags: ['Client Scopes'],
      summary: 'Get representation of the client scope',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ClientScopeRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    describeRoute({
      tags: ['Client Scopes'],
      summary: 'Update the client scope',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    describeRoute({
      tags: ['Client Scopes'],
      summary: 'Delete the client scope',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/add-models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ProtocolMapperRepresentationSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/protocol/:protocol',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
        },
      },
      deprecated: true,
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get the roles associated with a client's scope Returns roles for the client.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Add client-level roles to the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Remove client-level roles from the client's scope.",
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/available',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/composite',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles associated with the client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Add a set of realm-level roles to the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Remove a set of realm-level roles from the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/available',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles that are available to attach to this client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/composite',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
      description:
        'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-session-stats',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Get client session stats Returns a JSON map.',
      description:
        'The key is the client id, the value is the number of sessions that currently are active with that client. Only clients that actually have a session associated with them will be in this map.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(v.record(v.string(), v.string()))) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates',
    describeRoute({
      tags: ['Client Scopes'],
      summary:
        'Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates',
    describeRoute({
      tags: ['Client Scopes'],
      summary: 'Create a new client scope Client Scope’s name must be unique!',
      responses: {
        '201': { description: 'Created' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    describeRoute({
      tags: ['Client Scopes'],
      summary: 'Get representation of the client scope',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ClientScopeRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    describeRoute({
      tags: ['Client Scopes'],
      summary: 'Update the client scope',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    describeRoute({
      tags: ['Client Scopes'],
      summary: 'Delete the client scope',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/add-models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ProtocolMapperRepresentationSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/protocol/:protocol',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
        },
      },
      deprecated: true,
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get the roles associated with a client's scope Returns roles for the client.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Add client-level roles to the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Remove client-level roles from the client's scope.",
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/available',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/composite',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles associated with the client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Add a set of realm-level roles to the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Remove a set of realm-level roles from the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/available',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles that are available to attach to this client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/composite',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
      description:
        'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-types',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'List all client types available in the current realm',
      description:
        'This endpoint returns a list of both global and realm level client types and the attributes they set',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ClientTypesRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-types',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Update a client type',
      description: 'This endpoint allows you to update a realm level client type',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientTypesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients',
    describeRoute({
      tags: ['Clients'],
      summary: 'Get clients belonging to the realm.',
      description:
        'If a client can’t be retrieved from the storage due to a problem with the underlying storage, it is silently removed from the returned list. This ensures that concurrent modifications to the list don’t prevent callers from retrieving this list.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ClientRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.object({
        clientId: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        q: v.optional(v.string()),
        search: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        viewableOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients',
    describeRoute({
      tags: ['Clients'],
      summary: 'Create a new client Client’s client_id must be unique!',
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients-initial-access',
    describeRoute({
      tags: ['Client Initial Access'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.array(ClientInitialAccessPresentationSchema)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients-initial-access',
    describeRoute({
      tags: ['Client Initial Access'],
      summary: 'Create a new initial access token.',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(ClientInitialAccessCreatePresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientInitialAccessCreatePresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients-initial-access/:id',
    describeRoute({
      tags: ['Client Initial Access'],
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid',
    describeRoute({
      tags: ['Clients'],
      summary: 'Get representation of the client',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ClientRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid',
    describeRoute({
      tags: ['Clients'],
      summary: 'Update the client',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid',
    describeRoute({
      tags: ['Clients'],
      summary: 'Delete the client',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ResourceServerRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    describeRoute({ responses: { '204': { description: 'No Content' } } }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', ResourceServerRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/import',
    describeRoute({ responses: { '204': { description: 'No Content' } } }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', ResourceServerRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(AbstractPolicyRepresentationSchema)) },
          },
        },
        '204': { description: 'No Content' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        permission: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        policyId: v.optional(v.string()),
        resource: v.optional(v.string()),
        resourceType: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    describeRoute({ responses: { '201': { description: 'Created' } } }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/evaluate',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PolicyEvaluationResponseSchema) } },
        },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', PolicyEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/providers',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(PolicyProviderRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/search',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AbstractPolicyRepresentationSchema) } },
        },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('query', v.partial(v.object({ fields: v.string(), name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(AbstractPolicyRepresentationSchema)) },
          },
        },
        '204': { description: 'No Content' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        permission: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        policyId: v.optional(v.string()),
        resource: v.optional(v.string()),
        resourceType: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    describeRoute({ responses: { '201': { description: 'Created' } } }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/evaluate',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PolicyEvaluationResponseSchema) } },
        },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', PolicyEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/providers',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(PolicyProviderRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/search',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AbstractPolicyRepresentationSchema) } },
        },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('query', v.partial(v.object({ fields: v.string(), name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ResourceRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    describeRoute({
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(ResourceRepresentationSchema) } },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    validator('json', ResourceRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/search',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ResourceRepresentationSchema) } },
        },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ResourceRepresentationSchema) } },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    describeRoute({
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not Found' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    validator('json', ResourceRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    describeRoute({
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not Found' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/attributes',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/permissions',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(PolicyRepresentationSchema)) },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/scopes',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(ScopeRepresentationSchema)) } },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(ScopeRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
          scopeId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', ScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/search',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(ScopeRepresentationSchema)) } },
        },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ScopeRepresentationSchema) } },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    validator('json', ScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/permissions',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(PolicyRepresentationSchema)) },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/resources',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ResourceRepresentationSchema)) },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/settings',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ResourceServerRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr',
    describeRoute({
      tags: ['Client Attribute Certificate'],
      summary: 'Get key info',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/download',
    describeRoute({
      tags: ['Client Attribute Certificate'],
      summary: 'Get a keystore file for the client, containing the public certificate',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
      },
      deprecated: true,
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    validator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate',
    describeRoute({
      tags: ['Client Attribute Certificate'],
      summary: 'Generate a new certificate with new key pair',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
        },
      },
      deprecated: true,
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate-and-download',
    describeRoute({
      tags: ['Client Attribute Certificate'],
      summary:
        'Generate a new keypair and certificate, and get the private key file\n\nGenerates a keypair and certificate and serves the private key in a specified keystore format.\nOnly generated public certificate is saved in Keycloak DB - the private key is not.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
      },
      deprecated: true,
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    validator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload',
    describeRoute({
      tags: ['Client Attribute Certificate'],
      summary: 'Upload only certificate, not private key',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
        },
      },
      deprecated: true,
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload-certificate',
    describeRoute({
      tags: ['Client Attribute Certificate'],
      summary: 'Upload only certificate, not private key',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    describeRoute({
      tags: ['Clients'],
      summary: 'Get the client secret',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CredentialRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    describeRoute({
      tags: ['Clients'],
      summary: 'Generate a new secret for the client',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CredentialRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    describeRoute({
      tags: ['Clients'],
      summary: 'Get the rotated client secret',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CredentialRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    describeRoute({
      tags: ['Clients'],
      summary: 'Invalidate the rotated secret for the client',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes',
    describeRoute({
      tags: ['Clients'],
      summary: 'Get default client scopes.  Only name and ids are returned.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    describeRoute({ tags: ['Clients'], responses: { '204': { description: 'No Content' } } }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    describeRoute({ tags: ['Clients'], responses: { '204': { description: 'No Content' } } }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-access-token',
    describeRoute({
      tags: ['Clients'],
      summary: 'Create JSON with payload of example access token',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AccessTokenSchema) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-id-token',
    describeRoute({
      tags: ['Clients'],
      summary: 'Create JSON with payload of example id token',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(IDTokenSchema) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-saml-response',
    describeRoute({
      tags: ['Clients'],
      summary: 'Create JSON with an example SAML response as payload',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SamlExampleResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-userinfo',
    describeRoute({
      tags: ['Clients'],
      summary: 'Create JSON with payload of example user info',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('query', v.partial(v.object({ scope: v.string(), userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/protocol-mappers',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Return list of all protocol mappers, which will be used when generating tokens issued for particular client.',
      description:
        'This means protocol mappers assigned to this client directly and protocol mappers assigned to all client scopes of this client.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(v.array(ProtocolMapperEvaluationRepresentationSchema)),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him.',
      description:
        'This contains scope mappings, which this client has directly, as well as scope mappings, which are granted to all client scopes, which are linked with this client.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), roleContainerId: v.string() }),
    ),
    validator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    describeRoute({
      tags: ['Clients'],
      summary:
        "Get roles, which this client doesn't have scope for and can't have them in the accessToken issued for him.",
      description:
        'Defacto all the other roles of particular role container, which are not in {@link #getGrantedScopeMappings()}',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), roleContainerId: v.string() }),
    ),
    validator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/installation/providers/:providerId',
    describeRoute({ tags: ['Clients'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), providerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/nodes',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Register a cluster node with the client Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle by sending registration request to Keycloak',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description:
            'Bad Request - node hostname is missing, contains reserved characters, or is rejected by client policy',
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/nodes/:node',
    describeRoute({
      tags: ['Clients'],
      summary: 'Unregister a cluster node from the client',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), node: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-session-count',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Get application offline session count Returns a number of offline user sessions associated with this client { "count": number }',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-sessions',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Get offline sessions for client. Returns a list of offline user sessions associated with this client',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(UserSessionRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes',
    describeRoute({
      tags: ['Clients'],
      summary: 'Get optional client scopes.  Only name and ids are returned.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    describeRoute({ tags: ['Clients'], responses: { '204': { description: 'No Content' } } }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    describeRoute({ tags: ['Clients'], responses: { '204': { description: 'No Content' } } }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/add-models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      responses: { '201': { description: 'Created' }, '409': { description: 'Conflict' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ProtocolMapperRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() })),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/protocol/:protocol',
    describeRoute({
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), protocol: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/push-revocation',
    describeRoute({
      tags: ['Clients'],
      summary:
        "Push the client's revocation policy to its admin URL If the client has an admin URL, push revocation policy to it.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GlobalRequestResultSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/registration-access-token',
    describeRoute({
      tags: ['Clients'],
      summary: 'Generate a new registration access token for the client',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ClientRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    describeRoute({
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    describeRoute({
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    describeRoute({
      tags: ['Roles'],
      summary: 'Get a role by name',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(RoleRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    describeRoute({
      tags: ['Roles'],
      summary: 'Update a role by name',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    describeRoute({
      tags: ['Roles'],
      summary: 'Delete a role by name',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    describeRoute({
      tags: ['Roles'],
      summary: 'Get composites of the role',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    describeRoute({
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    describeRoute({
      tags: ['Roles'],
      summary: "Remove roles from the role's composite",
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/clients/:targetClientUuid',
    describeRoute({
      tags: ['Roles'],
      summary: "Get client-level roles for the client that are in the role's composite",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'role-name': v.string(),
        targetClientUuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/realm',
    describeRoute({
      tags: ['Roles'],
      summary: "Get realm-level roles of the role's composite",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/groups',
    describeRoute({
      tags: ['Roles'],
      summary: 'Returns a stream of groups that have the specified role name',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    describeRoute({
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    describeRoute({
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/users',
    describeRoute({
      tags: ['Roles'],
      summary: 'Returns a stream of users that have the specified role name.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(UserRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
        },
      },
      deprecated: true,
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get the roles associated with a client's scope Returns roles for the client.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Add client-level roles to the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Remove client-level roles from the client's scope.",
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/available',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/composite',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles associated with the client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Add a set of realm-level roles to the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Remove a set of realm-level roles from the client's scope",
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/available',
    describeRoute({
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles that are available to attach to this client's scope",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/composite',
    describeRoute({
      tags: ['Scope Mappings'],
      summary:
        'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
      description:
        'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/service-account-user',
    describeRoute({
      tags: ['Clients'],
      summary: 'Get a user dedicated to the service account',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/session-count',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Get application session count Returns a number of user sessions associated with this client { "count": number }',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/test-nodes-available',
    describeRoute({
      tags: ['Clients'],
      summary:
        "Test if registered cluster nodes are available Tests availability by sending 'ping' request to all cluster nodes.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GlobalRequestResultSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/user-sessions',
    describeRoute({
      tags: ['Clients'],
      summary:
        'Get user sessions for client. Returns a list of user sessions associated with this client.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(UserSessionRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    validator(
      'query',
      v.object({
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components',
    describeRoute({
      tags: ['Component'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ComponentRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          parent: v.string(),
          providerId: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/components',
    describeRoute({ tags: ['Component'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id',
    describeRoute({
      tags: ['Component'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ComponentRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/components/:id',
    describeRoute({ tags: ['Component'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/components/:id',
    describeRoute({ tags: ['Component'], responses: { '204': { description: 'No Content' } } }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id/sub-component-types',
    describeRoute({
      tags: ['Component'],
      summary:
        'List of subcomponent types that are available to configure for a particular parent component.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ComponentTypeRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('query', v.partial(v.object({ type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/credential-registrators',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-default-client-scopes',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Get realm default client scopes. Only name and ids are returned.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-groups',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Get group hierarchy.  Only name and ids are returned.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-groups/:groupId',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-groups/:groupId',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-optional-client-scopes',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Get realm optional client scopes. Only name and ids are returned.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events',
    describeRoute({
      tags: ['Realms Admin'],
      summary:
        'Get events Returns all events, or filters them based on URL query parameters listed here',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(EventRepresentationSchema)) } },
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.object({
        client: v.optional(v.string()),
        dateFrom: v.optional(v.string()),
        dateTo: v.optional(v.string()),
        direction: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        ipAddress: v.optional(v.string()),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        user: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/events',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Delete all events',
      responses: { '204': { description: 'No Content' }, '403': { description: 'Forbidden' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events/config',
    describeRoute({
      tags: ['Realms Admin'],
      summary:
        'Get the events provider configuration Returns JSON object with events provider configuration',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RealmEventsConfigRepresentationSchema) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/events/config',
    describeRoute({
      tags: ['Realms Admin'],
      description: 'Update the events provider Change the events provider and/or its configuration',
      responses: { '204': { description: 'No Content' }, '403': { description: 'Forbidden' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', RealmEventsConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/group-by-path/:path',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GroupRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), path: v.pipe(v.string(), v.regex(/.*/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups',
    describeRoute({
      tags: ['Groups'],
      summary:
        'Get group hierarchy.  Only `name` and `id` are returned.  `subGroups` are only returned when using the `search` or `q` parameter. If none of these parameters is provided, the top-level groups are returned without `subGroups` being filled.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        populateHierarchy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups',
    describeRoute({
      tags: ['Groups'],
      summary: 'create or add a top level realm groupSet or create child.',
      description:
        'This will update the group and set the parent if it exists. Create it and set the parent if the group doesn’t exist.',
      responses: {
        '201': { description: 'Created' },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/count',
    describeRoute({
      tags: ['Groups'],
      summary: 'Returns the groups counts.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.object({
        search: v.optional(v.string()),
        top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id',
    describeRoute({
      tags: ['Groups'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GroupRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id',
    describeRoute({
      tags: ['Groups'],
      summary: 'Update group, ignores subgroups.',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id',
    describeRoute({ tags: ['Groups'], responses: { '204': { description: 'No Content' } } }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/children',
    describeRoute({
      tags: ['Groups'],
      summary:
        'Return a paginated list of subgroups that have a parent group corresponding to the group on the URL',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/children',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set or create child.',
      description:
        'This will just set the parent if it exists. Create it and set the parent if the group doesn’t exist.',
      responses: {
        '201': { description: 'Created' },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    describeRoute({
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    describeRoute({
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/members',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get users Returns a stream of users, filtered according to query parameters',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(UserRepresentationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user or group, and the app',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user or group role mapping',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user or group role mapping',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/available',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user or group',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/composite',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings This recurses any composite roles',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/available',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/composite',
    describeRoute({
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/import-config',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Import identity provider from JSON body',
      description: 'Import identity provider from uploaded JSON file',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.record(v.string(), v.string())) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', v.record(v.string(), v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'List identity providers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(IdentityProviderRepresentationSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          capability: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          realmOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Create a new identity provider',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Get the identity provider',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(IdentityProviderRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Update the identity provider',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Delete the identity provider',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/export',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Export public broker configuration for identity provider',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('query', v.partial(v.object({ format: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    describeRoute({
      tags: ['Identity Providers'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    describeRoute({
      tags: ['Identity Providers'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mapper-types',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Get mapper types for identity provider',
      responses: {
        '200': {
          description: 'OK',
          content: {
            '*/*': {
              schema: resolver(
                v.record(v.string(), IdentityProviderMapperTypeRepresentationSchema),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Get mappers for identity provider',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.array(IdentityProviderMapperRepresentationSchema)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Add a mapper to identity provider',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Get mapper by id for the identity provider',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(IdentityProviderMapperRepresentationSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Update a mapper for the identity provider',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    validator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Delete a mapper for the identity provider',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/reload-keys',
    describeRoute({
      tags: ['Identity Providers'],
      summary:
        'Reaload keys for the identity provider if the provider supports it, "true" is returned if reload was performed, "false" if not.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.boolean()) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/providers/:provider_id',
    describeRoute({
      tags: ['Identity Providers'],
      summary: 'Get the identity provider factory for that provider id',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string(), provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/upload-certificate',
    describeRoute({
      tags: ['Client Attribute Certificate'],
      summary:
        'Uploads a certificate, prepares the jwks or public key associated, and returns the certificate representation.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/keys',
    describeRoute({
      tags: ['Key'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(KeysMetadataRepresentationSchema) } },
        },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.record(v.string(), v.string())) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), locale: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          useRealmDefaultLocaleFallback: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/localization/:locale',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Import localization from uploaded JSON file',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), locale: v.string() })),
    validator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), locale: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale/:key',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': { description: 'OK', content: { 'text/plain': { schema: resolver(v.string()) } } },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), key: v.string(), locale: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/localization/:locale/:key',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), key: v.string(), locale: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale/:key',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), key: v.string(), locale: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/logout-all',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Removes all user sessions.',
      description:
        'Any client that has an admin url will also be told to invalidate any sessions they have.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GlobalRequestResultSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations',
    describeRoute({
      tags: ['Organizations'],
      summary:
        'Returns a paginated list of organizations filtered according to the specified parameters',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(OrganizationRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        identityProvider: v.optional(v.string()),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Creates a new organization',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', OrganizationRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/count',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns the organizations counts.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          exact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          identityProvider: v.string(),
          q: v.string(),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/members/:member-id/organizations',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns the organizations associated with the user that has the specified id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(OrganizationRepresentationSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'member-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns the organization representation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(OrganizationRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Updates the organization',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator('json', OrganizationRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Deletes the organization',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Get organization groups',
      description:
        'Returns organization groups. When `search` parameter is provided, groups are searched by name. When `q` parameter is provided, groups are searched by attributes. If neither parameter is provided, top-level groups are returned.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        populateHierarchy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Creates a new top-level group or moves an existing group to top-level',
      description:
        'Creates a new top-level group in the organization. If the group representation includes an ID, moves the existing organization group to be a top-level group. If no ID is provided, creates a new top-level group.',
      responses: {
        '201': { description: 'Created' },
        '204': { description: 'No Content - Group moved to top-level' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found - Group does not exist' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/group-by-path/:path',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Get organization group by path',
      description: 'Returns the organization group with the specified path',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GroupRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        path: v.pipe(v.string(), v.regex(/.*/)),
      }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Get organization group representation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GroupRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Update organization group',
      description:
        "Updates the organization group's name, description, and attributes. Subgroups are not affected.",
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Delete the organization group',
      description: 'Deletes the organization group and all its subgroups',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Get subgroups of this organization group',
      description: 'Returns a paginated stream of subgroups that belong to this organization group',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Create or move a subgroup',
      description:
        'Creates a new subgroup under this organization group. If the group representation includes an ID, moves the existing group to be a child of this group. If no ID is provided, creates a new subgroup.',
      responses: {
        '201': { description: 'Created' },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Get members of this organization group',
      description: 'Returns a paginated list of organization members that belong to this group',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(MemberRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Add a user to this organization group',
      description:
        'Adds an organization member to this group. The user must be a member of the organization.',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request - User is not a member of the organization' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found - User does not exist' },
        '409': { description: 'Conflict - User is already a member of the group' },
      },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        userId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Remove a user from this organization group',
      description:
        'Removes a user from this organization group. The user remains a member of the organization.',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found - User does not exist' },
      },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        userId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user or group, and the app',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user or group role mapping',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user or group role mapping',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/available',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user or group',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/composite',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings This recurses any composite roles',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/available',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/composite',
    describeRoute({
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns all identity providers associated with the organization',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(IdentityProviderRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Adds the identity provider with the specified id to the organization',
      description:
        'Adds, or associates, an existing identity provider with the organization. If no identity provider is found, or if it is already associated with the organization, an error response is returned',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    describeRoute({
      tags: ['Organizations'],
      summary:
        'Returns the identity provider associated with the organization that has the specified alias',
      description:
        'Searches for an identity provider with the given alias. If one is found and is associated with the organization, it is returned. Otherwise, an error response with status NOT_FOUND is returned',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(IdentityProviderRepresentationSchema) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    describeRoute({
      tags: ['Organizations'],
      summary:
        'Updates the per-association config for the identity provider linked to the organization',
      description:
        'Updates the autoMembership and membershipType settings for the link between the organization and the identity provider with the given alias. If the provider is not linked to the organization, a NOT_FOUND error is returned',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() })),
    validator('json', OrganizationIdentityProviderLinkRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Removes the identity provider with the specified alias from the organization',
      description:
        'Breaks the association between the identity provider and the organization. The provider itself is not deleted. If no provider is found, or if it is not currently associated with the org, an error response is returned',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias/groups',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns organization groups for the identity provider',
      description:
        'Returns organization groups that can be used in identity provider mappers. Only returns groups if the identity provider is associated with the organization.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Get invitations for the organization',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(v.array(OrganizationInvitationRepresentationSchema)),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          email: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          firstName: v.string(),
          lastName: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          search: v.string(),
          status: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Get invitation by ID',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(OrganizationInvitationRepresentationSchema) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Delete an invitation',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id/resend',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Resend an invitation',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members',
    describeRoute({
      tags: ['Organizations'],
      summary:
        'Returns a paginated list of organization members filtered according to the specified parameters',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(MemberRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        membershipType: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Adds the user with the specified id as a member of the organization',
      description:
        'Adds, or associates, an existing user with the organization. If no user is found, or if it is already associated with the organization, an error response is returned',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/count',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns number of members in the organization.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-existing-user',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Invites an existing user to the organization, using the specified user id',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator('form', v.partial(v.object({ id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-user',
    describeRoute({
      tags: ['Organizations'],
      summary:
        'Invites an existing user or sends a registration link to a new user, based on the provided e-mail address.',
      description:
        "If the user with the given e-mail address exists, it sends an invitation link, otherwise it sends a registration link. The client_id query parameter is optional. If no client_id is provided, the account client is used. After accepting the invitation the user is redirected to the selected client's home URL; for the account client the organization redirect URL is used instead when configured.",
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    validator('query', v.partial(v.object({ client_id: v.string() }))),
    validator(
      'form',
      v.partial(v.object({ email: v.string(), firstName: v.string(), lastName: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns the member of the organization with the specified id',
      description:
        'Searches for auser with the given id. If one is found, and is currently a member of the organization, returns it. Otherwise,an error response with status NOT_FOUND is returned',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemberRepresentationSchema) } },
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Removes the user with the specified id from the organization',
      description:
        'Breaks the association between the user and organization. The user itself is deleted in case the membership is managed, otherwise the user is not deleted. If no user is found, or if they are not a member of the organization, an error response is returned',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/groups',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns the organization group memberships for a member with the specified id',
      description:
        'Searches for auser with the given id. If one is found, and is currently a member of the organization, returns the groups from the organizationwhere the user is member of. Otherwise, an error response with status NOT_FOUND is returned',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/membership-type',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Updates the membership type of the member with the specified id',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    validator('json', MembershipTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/organizations',
    describeRoute({
      tags: ['Organizations'],
      summary: 'Returns the organizations associated with the user that has the specified id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(OrganizationRepresentationSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/partial-export',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Partial export of existing realm into a JSON file.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RealmRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          exportClients: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exportGroupsAndRoles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/partialImport',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Partial import from a JSON file to an existing realm.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', v.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/push-revocation',
    describeRoute({
      tags: ['Realms Admin'],
      summary:
        "Push the realm's revocation policy to any client that has an admin url associated with it.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GlobalRequestResultSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles',
    describeRoute({
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles',
    describeRoute({
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary: "Get a specific role's representation",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(RoleRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary: 'Update the role',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary: 'Delete the role',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary:
        "Get role's children Returns a set of role's children provided the role is a composite.",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary: 'Make the role a composite role by associating some child roles',
      responses: { '204': { description: 'No Content' }, '403': { description: 'Forbidden' } },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary: "Remove a set of roles from the role's composite",
      responses: { '204': { description: 'No Content' }, '403': { description: 'Forbidden' } },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/clients/:clientUuid',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary: "Get client-level roles for the client that are in the role's composite",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), clientUuid: v.string(), 'role-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/realm',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary: "Get realm-level roles that are in the role's composite",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    describeRoute({
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name',
    describeRoute({
      tags: ['Roles'],
      summary: 'Get a role by name',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(RoleRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name',
    describeRoute({
      tags: ['Roles'],
      summary: 'Update a role by name',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name',
    describeRoute({
      tags: ['Roles'],
      summary: 'Delete a role by name',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites',
    describeRoute({
      tags: ['Roles'],
      summary: 'Get composites of the role',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles/:role-name/composites',
    describeRoute({
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name/composites',
    describeRoute({
      tags: ['Roles'],
      summary: "Remove roles from the role's composite",
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/clients/:targetClientUuid',
    describeRoute({
      tags: ['Roles'],
      summary: "Get client-level roles for the client that are in the role's composite",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'role-name': v.string(), targetClientUuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/realm',
    describeRoute({
      tags: ['Roles'],
      summary: "Get realm-level roles of the role's composite",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/groups',
    describeRoute({
      tags: ['Roles'],
      summary: 'Returns a stream of groups that have the specified role name',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    describeRoute({
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    describeRoute({
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/users',
    describeRoute({
      tags: ['Roles'],
      summary: 'Returns a stream of users that have the specified role name.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(UserRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/sessions/:session',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Remove a specific user session.',
      description:
        'Any client that has an admin url will also be told to invalidate this particular session.',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), session: v.string() })),
    validator(
      'query',
      v.object({
        isOffline: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/testSMTPConnection',
    describeRoute({
      tags: ['Realms Admin'],
      summary: 'Test SMTP connection with current logged in user',
      responses: {
        '204': { description: 'No Content' },
        '500': { description: 'Internal Server Error' },
      },
      deprecated: true,
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', v.record(v.string(), v.string())),
    validator('form', v.partial(v.object({ config: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users',
    describeRoute({
      tags: ['Users'],
      summary: 'Get users Returns a stream of users, filtered according to query parameters.',
      description:
        "Returns a stream of users. Note that the 'credentials' field in the returned UserRepresentation objects is typically not populated for performance reasons. If specific credential metadata is required, use the dedicated 'GET /admin/realms/{realm}/users/{user-id}/credentials' endpoint.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(UserRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          createdAfter: v.string(),
          createdBefore: v.string(),
          email: v.string(),
          emailVerified: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          firstName: v.string(),
          idpAlias: v.string(),
          idpUserId: v.string(),
          lastName: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          q: v.string(),
          search: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users',
    describeRoute({
      tags: ['Users'],
      summary: 'Create a new user Username must be unique.',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request', content: {} },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict', content: {} },
        '500': { description: 'Internal Server Error', content: {} },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users-management-permissions',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users-management-permissions',
    describeRoute({
      tags: ['Realms Admin'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/count',
    describeRoute({
      tags: ['Users'],
      summary: 'Returns the number of users that match the given criteria.',
      description:
        'It can be called in three different ways. 1. Don’t specify any criteria and pass {@code null}. The number of all users within that realm will be returned. <p> 2. If {@code search} is specified other criteria such as {@code last} will be ignored even though you set them. The {@code search} string will be matched against the first and last name, the username and the email of a user. <p> 3. If {@code search} is unspecified but any of {@code last}, {@code first}, {@code email} or {@code username} those criteria are matched against their respective fields on a user entity. Combined with a logical and.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          createdAfter: v.string(),
          createdBefore: v.string(),
          email: v.string(),
          emailVerified: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          firstName: v.string(),
          idpAlias: v.string(),
          idpUserId: v.string(),
          lastName: v.string(),
          q: v.string(),
          search: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile',
    describeRoute({
      tags: ['Users'],
      description: 'Get the configuration for the user profile',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UPConfigSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/profile',
    describeRoute({
      tags: ['Users'],
      description: 'Set the configuration for the user profile',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UPConfigSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', UPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile/metadata',
    describeRoute({
      tags: ['Users'],
      description: 'Get the UserProfileMetadata from the configuration',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserProfileMetadataSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id',
    describeRoute({
      tags: ['Users'],
      summary: 'Get representation of the user',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          userProfileMetadata: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id',
    describeRoute({
      tags: ['Users'],
      summary: 'Update the user',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request', content: {} },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict', content: {} },
        '500': { description: 'Internal Server Error', content: {} },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id',
    describeRoute({
      tags: ['Users'],
      summary: 'Delete the user',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request', content: {} },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/configured-user-storage-credential-types',
    describeRoute({
      tags: ['Users'],
      summary:
        'Return credential types, which are provided by the user storage where user is stored.',
      description:
        'Returned values can contain for example "password", "otp" etc. This will always return empty list for "local" users, which are not backed by any user storage',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/consents',
    describeRoute({
      tags: ['Users'],
      summary: 'Get consents granted by the user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(v.record(v.string(), v.any()))) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/consents/:client',
    describeRoute({
      tags: ['Users'],
      summary: 'Revoke consent and offline tokens for particular client from user',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/credentials',
    describeRoute({
      tags: ['Users'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(CredentialRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId',
    describeRoute({
      tags: ['Users'],
      summary: 'Remove a credential for a user',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    describeRoute({
      tags: ['Users'],
      summary: 'Move a credential to a position behind another credential',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        credentialId: v.string(),
        newPreviousCredentialId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveToFirst',
    describeRoute({
      tags: ['Users'],
      summary: 'Move a credential to a first position in the credentials list of the user',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/userLabel',
    describeRoute({
      tags: ['Users'],
      summary: 'Update a credential label for a user',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/disable-credential-types',
    describeRoute({
      tags: ['Users'],
      summary: 'Disable all credentials for a user of a specific type',
      responses: { '204': { description: 'No Content' }, '403': { description: 'Forbidden' } },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/execute-actions-email',
    describeRoute({
      tags: ['Users'],
      summary:
        'Send an email to the user with a link they can click to execute particular actions.',
      description:
        'An email contains a link the user can click to perform a set of required actions. The redirectUri and clientId parameters are optional. If no redirect is given, then there will be no link back to click after actions have completed. Redirect uri must be a valid uri for the particular clientId.',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request', content: {} },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error', content: {} },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          client_id: v.string(),
          lifespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          redirect_uri: v.string(),
        }),
      ),
    ),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/federated-identity',
    describeRoute({
      tags: ['Users'],
      summary: 'Get social logins associated with the user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.array(FederatedIdentityRepresentationSchema)),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    describeRoute({
      tags: ['Users'],
      summary: 'Add a social login provider to the user',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict', content: {} },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), provider: v.string() }),
    ),
    validator('json', FederatedIdentityRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    describeRoute({
      tags: ['Users'],
      summary: 'Remove a social login provider from user',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), provider: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups',
    describeRoute({
      tags: ['Users'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups/count',
    describeRoute({
      tags: ['Users'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    describeRoute({
      tags: ['Users'],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    describeRoute({
      tags: ['Users'],
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error', content: {} },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/impersonation',
    describeRoute({
      tags: ['Users'],
      summary: 'Impersonate the user',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.record(v.string(), v.any())) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/logout',
    describeRoute({
      tags: ['Users'],
      summary:
        'Remove all user sessions associated with the user Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.',
      responses: { '204': { description: 'No Content' }, '403': { description: 'Forbidden' } },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/offline-sessions/:clientUuid',
    describeRoute({
      tags: ['Users'],
      summary: 'Get offline sessions associated with the user and client',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(UserSessionRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), clientUuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password',
    describeRoute({
      tags: ['Users'],
      summary: 'Set up a new password for the user.',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Server Error', content: {} },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator('json', CredentialRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password-email',
    describeRoute({
      tags: ['Users'],
      summary: 'Send an email to the user with a link they can click to reset their password.',
      description:
        'The redirectUri and clientId parameters are optional. The default for the redirect is the account client. This endpoint has been deprecated.  Please use the execute-actions-email passing a list with UPDATE_PASSWORD within it.',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request', content: {} },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error', content: {} },
      },
      deprecated: true,
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator('query', v.partial(v.object({ client_id: v.string(), redirect_uri: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user or group, and the app',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user or group role mapping',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user or group role mapping',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/available',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user or group',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/composite',
    describeRoute({
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings This recurses any composite roles',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/available',
    describeRoute({
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/composite',
    describeRoute({
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/send-verify-email',
    describeRoute({
      tags: ['Users'],
      summary:
        'Send an email-verification email to the user An email contains a link the user can click to verify their email address.',
      description:
        'The redirectUri, clientId and lifespan parameters are optional. The default for the redirect is the account client. The default for the lifespan is 12 hours',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request', content: {} },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Server Error', content: {} },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          client_id: v.string(),
          lifespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          redirect_uri: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/sessions',
    describeRoute({
      tags: ['Users'],
      summary: 'Get sessions associated with the user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(UserSessionRepresentationSchema)) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/unmanagedAttributes',
    describeRoute({
      tags: ['Users'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.record(v.string(), v.array(v.string()))) },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows',
    describeRoute({
      tags: ['Workflows'],
      summary: 'List workflows',
      description: 'List workflows filtered by name and paginated using first and max parameters.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/yaml': { schema: resolver(WorkflowRepresentationSchema) },
            'application/json': { schema: resolver(WorkflowRepresentationSchema) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.object({
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows',
    describeRoute({
      tags: ['Workflows'],
      summary: 'Create workflow',
      description: 'Create a new workflow from the provided representation.',
      responses: { '201': { description: 'Created' }, '400': { description: 'Bad Request' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', WorkflowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/migrate',
    describeRoute({
      tags: ['Workflows'],
      summary: 'Migrate scheduled resources from one step to another',
      description:
        'Migrate scheduled resources from one step to another step in the same or in a different workflow.',
      responses: { '204': { description: 'No Content' }, '400': { description: 'Bad Request' } },
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('query', v.partial(v.object({ from: v.string(), to: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/scheduled/:resource-id',
    describeRoute({
      tags: ['Workflows'],
      summary: 'List scheduled workflows for resource',
      description: 'Return workflows that have scheduled steps for the given resource identifier.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(WorkflowRepresentationSchema) } },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('param', v.object({ realm: v.string(), 'resource-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/:id',
    describeRoute({
      tags: ['Workflows'],
      summary: 'Get workflow',
      description:
        'Get the workflow representation. Optionally exclude the workflow id from the response.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/yaml': { schema: resolver(WorkflowRepresentationSchema) },
            'application/json': { schema: resolver(WorkflowRepresentationSchema) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          includeId: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/workflows/:id',
    describeRoute({
      tags: ['Workflows'],
      summary: 'Update workflow',
      description:
        'Update the workflow configuration. This method does not update the workflow steps.',
      responses: { '204': { description: 'No Content' }, '400': { description: 'Bad Request' } },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', WorkflowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/workflows/:id',
    describeRoute({
      tags: ['Workflows'],
      summary: 'Delete workflow',
      description: 'Delete the workflow and its configuration.',
      responses: { '204': { description: 'No Content' }, '400': { description: 'Bad Request' } },
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/activate/:type/:resourceId',
    describeRoute({
      tags: ['Workflows'],
      summary: 'Activate workflow for resource',
      description:
        'Activate the workflow for the given resource type and identifier. Optionally schedule the first step using the notBefore parameter.',
      responses: { '204': { description: 'No Content' }, '400': { description: 'Bad Request' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), id: v.string(), resourceId: v.string(), type: v.object({}) }),
    ),
    validator('query', v.partial(v.object({ notBefore: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/deactivate/:type/:resourceId',
    describeRoute({
      tags: ['Workflows'],
      summary: 'Deactivate workflow for resource',
      description: 'Deactivate the workflow for the given resource type and identifier.',
      responses: { '204': { description: 'No Content' }, '400': { description: 'Bad Request' } },
    }),
    validator(
      'param',
      v.object({ realm: v.string(), id: v.string(), resourceId: v.string(), type: v.object({}) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
