import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClientTypeEnumSchema,
  DigestAlgorithmEnumSchema,
  EncryptionAlgorithmEnumSchema,
  ForceBindingEnumSchema,
  GoogleWorkspaceProviderSchema,
  GoogleWorkspaceProviderGroupSchema,
  GoogleWorkspaceProviderGroupRequestSchema,
  GoogleWorkspaceProviderRequestSchema,
  GoogleWorkspaceProviderUserSchema,
  GoogleWorkspaceProviderUserRequestSchema,
  IssuerModeEnumSchema,
  LDAPProviderSchema,
  LDAPProviderRequestSchema,
  MicrosoftEntraProviderSchema,
  MicrosoftEntraProviderGroupSchema,
  MicrosoftEntraProviderGroupRequestSchema,
  MicrosoftEntraProviderRequestSchema,
  MicrosoftEntraProviderUserSchema,
  MicrosoftEntraProviderUserRequestSchema,
  OAuth2DynamicClientRegistrationSchema,
  OAuth2DynamicClientRegistrationRequestSchema,
  OAuth2ProviderSchema,
  OAuth2ProviderRequestSchema,
  OAuth2ProviderSetupURLsSchema,
  PaginatedGoogleWorkspaceProviderGroupListSchema,
  PaginatedGoogleWorkspaceProviderListSchema,
  PaginatedGoogleWorkspaceProviderUserListSchema,
  PaginatedLDAPProviderListSchema,
  PaginatedMicrosoftEntraProviderGroupListSchema,
  PaginatedMicrosoftEntraProviderListSchema,
  PaginatedMicrosoftEntraProviderUserListSchema,
  PaginatedOAuth2DynamicClientRegistrationListSchema,
  PaginatedOAuth2ProviderListSchema,
  PaginatedProviderListSchema,
  PaginatedProxyProviderListSchema,
  PaginatedRACProviderListSchema,
  PaginatedRadiusProviderListSchema,
  PaginatedSAMLProviderListSchema,
  PaginatedSCIMProviderGroupListSchema,
  PaginatedSCIMProviderListSchema,
  PaginatedSCIMProviderUserListSchema,
  PaginatedSSFProviderListSchema,
  PaginatedWSFederationProviderListSchema,
  PatchedGoogleWorkspaceProviderRequestSchema,
  PatchedLDAPProviderRequestSchema,
  PatchedMicrosoftEntraProviderRequestSchema,
  PatchedOAuth2DynamicClientRegistrationRequestSchema,
  PatchedOAuth2ProviderRequestSchema,
  PatchedProxyProviderRequestSchema,
  PatchedRACProviderRequestSchema,
  PatchedRadiusProviderRequestSchema,
  PatchedSAMLProviderRequestSchema,
  PatchedSCIMProviderRequestSchema,
  PatchedSSFProviderRequestSchema,
  PatchedWSFederationProviderRequestSchema,
  PropertyMappingPreviewSchema,
  ProviderSchema,
  ProxyProviderSchema,
  ProxyProviderRequestSchema,
  RACProviderSchema,
  RACProviderRequestSchema,
  RadiusProviderSchema,
  RadiusProviderRequestSchema,
  SAMLBindingsEnumSchema,
  SAMLLogoutMethodsSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLProviderSchema,
  SAMLProviderImportRequestSchema,
  SAMLProviderRequestSchema,
  SCIMProviderSchema,
  SCIMProviderGroupSchema,
  SCIMProviderGroupRequestSchema,
  SCIMProviderRequestSchema,
  SCIMProviderUserSchema,
  SCIMProviderUserRequestSchema,
  SSFProviderSchema,
  SSFProviderRequestSchema,
  SignatureAlgorithmEnumSchema,
  SubModeEnumSchema,
  SyncObjectRequestSchema,
  SyncObjectResultSchema,
  SyncStatusSchema,
  TypeCreateSchema,
  UsedBySchema,
  WSFedSAMLVersionEnumSchema,
  WSFederationProviderSchema,
  WSFederationProviderRequestSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const providersHandler = new Hono()
  .get(
    '/providers/all/',
    describeRoute({
      operationId: 'providers_all_list',
      description: 'Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        backchannel: z.stringbool().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/all/:id/',
    describeRoute({
      operationId: 'providers_all_retrieve',
      description: 'Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/all/:id/',
    describeRoute({
      operationId: 'providers_all_destroy',
      description: 'Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/all/:id/used_by/',
    describeRoute({
      operationId: 'providers_all_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/all/types/',
    describeRoute({
      operationId: 'providers_all_types_list',
      description: 'Get all creatable types',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TypeCreateSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace/',
    describeRoute({
      operationId: 'providers_google_workspace_list',
      description: 'GoogleWorkspaceProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedGoogleWorkspaceProviderListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        delegated_subject: z.string().exactOptional(),
        exclude_users_service_account: z.stringbool().exactOptional(),
        group_filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/google_workspace/',
    describeRoute({
      operationId: 'providers_google_workspace_create',
      description: 'GoogleWorkspaceProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GoogleWorkspaceProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GoogleWorkspaceProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace/:id/',
    describeRoute({
      operationId: 'providers_google_workspace_retrieve',
      description: 'GoogleWorkspaceProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleWorkspaceProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/google_workspace/:id/',
    describeRoute({
      operationId: 'providers_google_workspace_update',
      description: 'GoogleWorkspaceProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleWorkspaceProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', GoogleWorkspaceProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/google_workspace/:id/',
    describeRoute({
      operationId: 'providers_google_workspace_destroy',
      description: 'GoogleWorkspaceProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/google_workspace/:id/',
    describeRoute({
      operationId: 'providers_google_workspace_partial_update',
      description: 'GoogleWorkspaceProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleWorkspaceProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedGoogleWorkspaceProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/google_workspace/:id/sync/object/',
    describeRoute({
      operationId: 'providers_google_workspace_sync_object_create',
      description: 'Sync/Re-sync a single user/group object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyncObjectResultSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', SyncObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace/:id/sync/status/',
    describeRoute({
      operationId: 'providers_google_workspace_sync_status_retrieve',
      description: "Get provider's sync status",
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyncStatusSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace/:id/used_by/',
    describeRoute({
      operationId: 'providers_google_workspace_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace_groups/',
    describeRoute({
      operationId: 'providers_google_workspace_groups_list',
      description: 'GoogleWorkspaceProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedGoogleWorkspaceProviderGroupListSchema),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/google_workspace_groups/',
    describeRoute({
      operationId: 'providers_google_workspace_groups_create',
      description: 'GoogleWorkspaceProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GoogleWorkspaceProviderGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GoogleWorkspaceProviderGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace_groups/:id/',
    describeRoute({
      operationId: 'providers_google_workspace_groups_retrieve',
      description: 'GoogleWorkspaceProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleWorkspaceProviderGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/google_workspace_groups/:id/',
    describeRoute({
      operationId: 'providers_google_workspace_groups_destroy',
      description: 'GoogleWorkspaceProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace_groups/:id/used_by/',
    describeRoute({
      operationId: 'providers_google_workspace_groups_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace_users/',
    describeRoute({
      operationId: 'providers_google_workspace_users_list',
      description: 'GoogleWorkspaceProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedGoogleWorkspaceProviderUserListSchema),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/google_workspace_users/',
    describeRoute({
      operationId: 'providers_google_workspace_users_create',
      description: 'GoogleWorkspaceProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GoogleWorkspaceProviderUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GoogleWorkspaceProviderUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace_users/:id/',
    describeRoute({
      operationId: 'providers_google_workspace_users_retrieve',
      description: 'GoogleWorkspaceProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleWorkspaceProviderUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/google_workspace_users/:id/',
    describeRoute({
      operationId: 'providers_google_workspace_users_destroy',
      description: 'GoogleWorkspaceProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/google_workspace_users/:id/used_by/',
    describeRoute({
      operationId: 'providers_google_workspace_users_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/ldap/',
    describeRoute({
      operationId: 'providers_ldap_list',
      description: 'LDAPProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedLDAPProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        base_dn__iexact: z.string().exactOptional(),
        certificate__kp_uuid__iexact: z.uuid().exactOptional(),
        certificate__name__iexact: z.string().exactOptional(),
        gid_start_number__iexact: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        tls_server_name__iexact: z.string().exactOptional(),
        uid_start_number__iexact: z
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
    '/providers/ldap/',
    describeRoute({
      operationId: 'providers_ldap_create',
      description: 'LDAPProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LDAPProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', LDAPProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/ldap/:id/',
    describeRoute({
      operationId: 'providers_ldap_retrieve',
      description: 'LDAPProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LDAPProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/ldap/:id/',
    describeRoute({
      operationId: 'providers_ldap_update',
      description: 'LDAPProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LDAPProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', LDAPProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/ldap/:id/',
    describeRoute({
      operationId: 'providers_ldap_destroy',
      description: 'LDAPProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/ldap/:id/',
    describeRoute({
      operationId: 'providers_ldap_partial_update',
      description: 'LDAPProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LDAPProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedLDAPProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/ldap/:id/used_by/',
    describeRoute({
      operationId: 'providers_ldap_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra/',
    describeRoute({
      operationId: 'providers_microsoft_entra_list',
      description: 'MicrosoftEntraProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedMicrosoftEntraProviderListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        exclude_users_service_account: z.stringbool().exactOptional(),
        group_filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/microsoft_entra/',
    describeRoute({
      operationId: 'providers_microsoft_entra_create',
      description: 'MicrosoftEntraProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MicrosoftEntraProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', MicrosoftEntraProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra/:id/',
    describeRoute({
      operationId: 'providers_microsoft_entra_retrieve',
      description: 'MicrosoftEntraProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MicrosoftEntraProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/microsoft_entra/:id/',
    describeRoute({
      operationId: 'providers_microsoft_entra_update',
      description: 'MicrosoftEntraProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MicrosoftEntraProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', MicrosoftEntraProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/microsoft_entra/:id/',
    describeRoute({
      operationId: 'providers_microsoft_entra_destroy',
      description: 'MicrosoftEntraProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/microsoft_entra/:id/',
    describeRoute({
      operationId: 'providers_microsoft_entra_partial_update',
      description: 'MicrosoftEntraProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MicrosoftEntraProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedMicrosoftEntraProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/microsoft_entra/:id/sync/object/',
    describeRoute({
      operationId: 'providers_microsoft_entra_sync_object_create',
      description: 'Sync/Re-sync a single user/group object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyncObjectResultSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', SyncObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra/:id/sync/status/',
    describeRoute({
      operationId: 'providers_microsoft_entra_sync_status_retrieve',
      description: "Get provider's sync status",
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyncStatusSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra/:id/used_by/',
    describeRoute({
      operationId: 'providers_microsoft_entra_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra_groups/',
    describeRoute({
      operationId: 'providers_microsoft_entra_groups_list',
      description: 'MicrosoftEntraProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedMicrosoftEntraProviderGroupListSchema),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/microsoft_entra_groups/',
    describeRoute({
      operationId: 'providers_microsoft_entra_groups_create',
      description: 'MicrosoftEntraProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MicrosoftEntraProviderGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', MicrosoftEntraProviderGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra_groups/:id/',
    describeRoute({
      operationId: 'providers_microsoft_entra_groups_retrieve',
      description: 'MicrosoftEntraProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MicrosoftEntraProviderGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/microsoft_entra_groups/:id/',
    describeRoute({
      operationId: 'providers_microsoft_entra_groups_destroy',
      description: 'MicrosoftEntraProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra_groups/:id/used_by/',
    describeRoute({
      operationId: 'providers_microsoft_entra_groups_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra_users/',
    describeRoute({
      operationId: 'providers_microsoft_entra_users_list',
      description: 'MicrosoftEntraProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedMicrosoftEntraProviderUserListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/microsoft_entra_users/',
    describeRoute({
      operationId: 'providers_microsoft_entra_users_create',
      description: 'MicrosoftEntraProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MicrosoftEntraProviderUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', MicrosoftEntraProviderUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra_users/:id/',
    describeRoute({
      operationId: 'providers_microsoft_entra_users_retrieve',
      description: 'MicrosoftEntraProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MicrosoftEntraProviderUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/microsoft_entra_users/:id/',
    describeRoute({
      operationId: 'providers_microsoft_entra_users_destroy',
      description: 'MicrosoftEntraProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/microsoft_entra_users/:id/used_by/',
    describeRoute({
      operationId: 'providers_microsoft_entra_users_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/oauth2/',
    describeRoute({
      operationId: 'providers_oauth2_list',
      description: 'OAuth2Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedOAuth2ProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        access_code_validity: z.string().exactOptional(),
        access_token_validity: z.string().exactOptional(),
        application: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        client_id: z.string().exactOptional(),
        client_type: ClientTypeEnumSchema.meta({
          description:
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
        }).exactOptional(),
        include_claims_in_id_token: z.stringbool().exactOptional(),
        issuer_mode: IssuerModeEnumSchema.meta({
          description: 'Configure how the issuer field of the ID Token should be filled.\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        refresh_token_validity: z.string().exactOptional(),
        search: z.string().exactOptional(),
        signing_key: z.uuid().exactOptional(),
        sub_mode: SubModeEnumSchema.meta({
          description:
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/oauth2/',
    describeRoute({
      operationId: 'providers_oauth2_create',
      description: 'OAuth2Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(OAuth2ProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', OAuth2ProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/oauth2-dcr/',
    describeRoute({
      operationId: 'providers_oauth2_dcr_list',
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedOAuth2DynamicClientRegistrationListSchema),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/oauth2-dcr/',
    describeRoute({
      operationId: 'providers_oauth2_dcr_create',
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(OAuth2DynamicClientRegistrationSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', OAuth2DynamicClientRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/oauth2-dcr/:pbm_uuid/',
    describeRoute({
      operationId: 'providers_oauth2_dcr_retrieve',
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OAuth2DynamicClientRegistrationSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/oauth2-dcr/:pbm_uuid/',
    describeRoute({
      operationId: 'providers_oauth2_dcr_update',
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OAuth2DynamicClientRegistrationSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    validator('json', OAuth2DynamicClientRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/oauth2-dcr/:pbm_uuid/',
    describeRoute({
      operationId: 'providers_oauth2_dcr_destroy',
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/oauth2-dcr/:pbm_uuid/',
    describeRoute({
      operationId: 'providers_oauth2_dcr_partial_update',
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OAuth2DynamicClientRegistrationSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    validator('json', PatchedOAuth2DynamicClientRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/oauth2/:id/',
    describeRoute({
      operationId: 'providers_oauth2_retrieve',
      description: 'OAuth2Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuth2ProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/oauth2/:id/',
    describeRoute({
      operationId: 'providers_oauth2_update',
      description: 'OAuth2Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuth2ProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', OAuth2ProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/oauth2/:id/',
    describeRoute({
      operationId: 'providers_oauth2_destroy',
      description: 'OAuth2Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/oauth2/:id/',
    describeRoute({
      operationId: 'providers_oauth2_partial_update',
      description: 'OAuth2Provider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuth2ProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedOAuth2ProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/oauth2/:id/preview_user/',
    describeRoute({
      operationId: 'providers_oauth2_preview_user_retrieve',
      description: 'Preview user data for provider',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PropertyMappingPreviewSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        for_user: z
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
  .get(
    '/providers/oauth2/:id/setup_urls/',
    describeRoute({
      operationId: 'providers_oauth2_setup_urls_retrieve',
      description: 'Get Providers setup URLs',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuth2ProviderSetupURLsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'Provider has no application assigned' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/oauth2/:id/used_by/',
    describeRoute({
      operationId: 'providers_oauth2_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/proxy/',
    describeRoute({
      operationId: 'providers_proxy_list',
      description: 'ProxyProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedProxyProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        basic_auth_enabled__iexact: z.stringbool().exactOptional(),
        basic_auth_password_attribute__iexact: z.string().exactOptional(),
        basic_auth_user_attribute__iexact: z.string().exactOptional(),
        certificate__kp_uuid__iexact: z.uuid().exactOptional(),
        certificate__name__iexact: z.string().exactOptional(),
        cookie_domain__iexact: z.string().exactOptional(),
        external_host__iexact: z.string().exactOptional(),
        internal_host__iexact: z.string().exactOptional(),
        internal_host_ssl_validation__iexact: z.stringbool().exactOptional(),
        mode__iexact: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        property_mappings__iexact: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        skip_path_regex__iexact: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/proxy/',
    describeRoute({
      operationId: 'providers_proxy_create',
      description: 'ProxyProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ProxyProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', ProxyProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/proxy/:id/',
    describeRoute({
      operationId: 'providers_proxy_retrieve',
      description: 'ProxyProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProxyProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/proxy/:id/',
    describeRoute({
      operationId: 'providers_proxy_update',
      description: 'ProxyProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProxyProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', ProxyProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/proxy/:id/',
    describeRoute({
      operationId: 'providers_proxy_destroy',
      description: 'ProxyProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/proxy/:id/',
    describeRoute({
      operationId: 'providers_proxy_partial_update',
      description: 'ProxyProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProxyProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedProxyProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/proxy/:id/used_by/',
    describeRoute({
      operationId: 'providers_proxy_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/rac/',
    describeRoute({
      operationId: 'providers_rac_list',
      description: 'RACProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedRACProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/rac/',
    describeRoute({
      operationId: 'providers_rac_create',
      description: 'RACProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RACProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', RACProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/rac/:id/',
    describeRoute({
      operationId: 'providers_rac_retrieve',
      description: 'RACProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RACProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/rac/:id/',
    describeRoute({
      operationId: 'providers_rac_update',
      description: 'RACProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RACProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', RACProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/rac/:id/',
    describeRoute({
      operationId: 'providers_rac_destroy',
      description: 'RACProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/rac/:id/',
    describeRoute({
      operationId: 'providers_rac_partial_update',
      description: 'RACProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RACProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedRACProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/rac/:id/used_by/',
    describeRoute({
      operationId: 'providers_rac_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/radius/',
    describeRoute({
      operationId: 'providers_radius_list',
      description: 'RadiusProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedRadiusProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        client_networks__iexact: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/radius/',
    describeRoute({
      operationId: 'providers_radius_create',
      description: 'RadiusProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RadiusProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', RadiusProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/radius/:id/',
    describeRoute({
      operationId: 'providers_radius_retrieve',
      description: 'RadiusProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RadiusProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/radius/:id/',
    describeRoute({
      operationId: 'providers_radius_update',
      description: 'RadiusProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RadiusProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', RadiusProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/radius/:id/',
    describeRoute({
      operationId: 'providers_radius_destroy',
      description: 'RadiusProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/radius/:id/',
    describeRoute({
      operationId: 'providers_radius_partial_update',
      description: 'RadiusProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RadiusProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedRadiusProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/radius/:id/used_by/',
    describeRoute({
      operationId: 'providers_radius_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/saml/',
    describeRoute({
      operationId: 'providers_saml_list',
      description: 'SAMLProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSAMLProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        acs_url: z.string().exactOptional(),
        assertion_valid_not_before: z.string().exactOptional(),
        assertion_valid_not_on_or_after: z.string().exactOptional(),
        audience: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authn_context_class_ref_mapping: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        backchannel_application: z.uuid().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        default_relay_state: z.string().exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.\n\n',
        }).exactOptional(),
        encryption_kp: z.uuid().exactOptional(),
        ignore_force_authn: z.stringbool().exactOptional(),
        invalidation_flow: z.uuid().exactOptional(),
        is_backchannel: z.stringbool().exactOptional(),
        issuer_override: z.string().exactOptional(),
        jwt_federation_providers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        name_id_mapping: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        session_valid_not_on_or_after: z.string().exactOptional(),
        sign_assertion: z.stringbool().exactOptional(),
        sign_logout_request: z.stringbool().exactOptional(),
        sign_logout_response: z.stringbool().exactOptional(),
        sign_response: z.stringbool().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        }).exactOptional(),
        sls_url: z.string().exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/saml/',
    describeRoute({
      operationId: 'providers_saml_create',
      description: 'SAMLProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SAMLProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SAMLProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/saml/:id/',
    describeRoute({
      operationId: 'providers_saml_retrieve',
      description: 'SAMLProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SAMLProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/saml/:id/',
    describeRoute({
      operationId: 'providers_saml_update',
      description: 'SAMLProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SAMLProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', SAMLProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/saml/:id/',
    describeRoute({
      operationId: 'providers_saml_destroy',
      description: 'SAMLProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/saml/:id/',
    describeRoute({
      operationId: 'providers_saml_partial_update',
      description: 'SAMLProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SAMLProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedSAMLProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/saml/:id/metadata/',
    describeRoute({
      operationId: 'providers_saml_metadata_retrieve',
      description: 'Return metadata as XML string',
      tags: ['providers'],
      security: [{ authentik: [] }, {}],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SAMLMetadataSchema) },
            'application/xml': { schema: resolver(SAMLMetadataSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'Provider has no application assigned' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        download: z.stringbool().exactOptional(),
        force_binding: ForceBindingEnumSchema.meta({
          description: 'Optionally force the metadata to only include one binding.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/saml/:id/preview_user/',
    describeRoute({
      operationId: 'providers_saml_preview_user_retrieve',
      description: 'Preview user data for provider',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PropertyMappingPreviewSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        for_user: z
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
  .get(
    '/providers/saml/:id/used_by/',
    describeRoute({
      operationId: 'providers_saml_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/saml/import_metadata/',
    describeRoute({
      operationId: 'providers_saml_import_metadata_create',
      description: 'Create provider from SAML Metadata',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SAMLProviderSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('form', SAMLProviderImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim/',
    describeRoute({
      operationId: 'providers_scim_list',
      description: 'SCIMProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSCIMProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        exclude_users_service_account: z.stringbool().exactOptional(),
        group_filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/scim/',
    describeRoute({
      operationId: 'providers_scim_create',
      description: 'SCIMProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SCIMProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SCIMProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim/:id/',
    describeRoute({
      operationId: 'providers_scim_retrieve',
      description: 'SCIMProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/scim/:id/',
    describeRoute({
      operationId: 'providers_scim_update',
      description: 'SCIMProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', SCIMProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/scim/:id/',
    describeRoute({
      operationId: 'providers_scim_destroy',
      description: 'SCIMProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/scim/:id/',
    describeRoute({
      operationId: 'providers_scim_partial_update',
      description: 'SCIMProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedSCIMProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/scim/:id/sync/object/',
    describeRoute({
      operationId: 'providers_scim_sync_object_create',
      description: 'Sync/Re-sync a single user/group object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyncObjectResultSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', SyncObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim/:id/sync/status/',
    describeRoute({
      operationId: 'providers_scim_sync_status_retrieve',
      description: "Get provider's sync status",
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyncStatusSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim/:id/used_by/',
    describeRoute({
      operationId: 'providers_scim_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim_groups/',
    describeRoute({
      operationId: 'providers_scim_groups_list',
      description: 'SCIMProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedSCIMProviderGroupListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/scim_groups/',
    describeRoute({
      operationId: 'providers_scim_groups_create',
      description: 'SCIMProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SCIMProviderGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SCIMProviderGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim_groups/:id/',
    describeRoute({
      operationId: 'providers_scim_groups_retrieve',
      description: 'SCIMProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMProviderGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/scim_groups/:id/',
    describeRoute({
      operationId: 'providers_scim_groups_destroy',
      description: 'SCIMProviderGroup Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim_groups/:id/used_by/',
    describeRoute({
      operationId: 'providers_scim_groups_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim_users/',
    describeRoute({
      operationId: 'providers_scim_users_list',
      description: 'SCIMProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedSCIMProviderUserListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/scim_users/',
    describeRoute({
      operationId: 'providers_scim_users_create',
      description: 'SCIMProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SCIMProviderUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SCIMProviderUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim_users/:id/',
    describeRoute({
      operationId: 'providers_scim_users_retrieve',
      description: 'SCIMProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMProviderUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/scim_users/:id/',
    describeRoute({
      operationId: 'providers_scim_users_destroy',
      description: 'SCIMProviderUser Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/scim_users/:id/used_by/',
    describeRoute({
      operationId: 'providers_scim_users_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/ssf/',
    describeRoute({
      operationId: 'providers_ssf_list',
      description: 'SSFProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSSFProviderListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/ssf/',
    describeRoute({
      operationId: 'providers_ssf_create',
      description: 'SSFProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SSFProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SSFProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/ssf/:id/',
    describeRoute({
      operationId: 'providers_ssf_retrieve',
      description: 'SSFProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSFProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/ssf/:id/',
    describeRoute({
      operationId: 'providers_ssf_update',
      description: 'SSFProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSFProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', SSFProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/ssf/:id/',
    describeRoute({
      operationId: 'providers_ssf_destroy',
      description: 'SSFProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/ssf/:id/',
    describeRoute({
      operationId: 'providers_ssf_partial_update',
      description: 'SSFProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSFProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedSSFProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/ssf/:id/used_by/',
    describeRoute({
      operationId: 'providers_ssf_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/wsfed/',
    describeRoute({
      operationId: 'providers_wsfed_list',
      description: 'WSFederationProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedWSFederationProviderListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        acs_url: z.string().exactOptional(),
        assertion_valid_not_before: z.string().exactOptional(),
        assertion_valid_not_on_or_after: z.string().exactOptional(),
        audience: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authn_context_class_ref_mapping: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        backchannel_application: z.uuid().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        default_relay_state: z.string().exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.\n\n',
        }).exactOptional(),
        encryption_kp: z.uuid().exactOptional(),
        ignore_force_authn: z.stringbool().exactOptional(),
        invalidation_flow: z.uuid().exactOptional(),
        is_backchannel: z.stringbool().exactOptional(),
        issuer_override: z.string().exactOptional(),
        jwt_federation_providers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        name_id_mapping: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        saml_version: WSFedSAMLVersionEnumSchema.meta({
          description:
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
        }).exactOptional(),
        search: z.string().exactOptional(),
        session_valid_not_on_or_after: z.string().exactOptional(),
        sign_assertion: z.stringbool().exactOptional(),
        sign_logout_request: z.stringbool().exactOptional(),
        sign_logout_response: z.stringbool().exactOptional(),
        sign_response: z.stringbool().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        }).exactOptional(),
        sls_url: z.string().exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/wsfed/',
    describeRoute({
      operationId: 'providers_wsfed_create',
      description: 'WSFederationProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(WSFederationProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', WSFederationProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/wsfed/:id/',
    describeRoute({
      operationId: 'providers_wsfed_retrieve',
      description: 'WSFederationProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WSFederationProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/wsfed/:id/',
    describeRoute({
      operationId: 'providers_wsfed_update',
      description: 'WSFederationProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WSFederationProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WSFederationProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/wsfed/:id/',
    describeRoute({
      operationId: 'providers_wsfed_destroy',
      description: 'WSFederationProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/wsfed/:id/',
    describeRoute({
      operationId: 'providers_wsfed_partial_update',
      description: 'WSFederationProvider Viewset',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WSFederationProviderSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedWSFederationProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/wsfed/:id/metadata/',
    describeRoute({
      operationId: 'providers_wsfed_metadata_retrieve',
      description: 'Return metadata as XML string',
      tags: ['providers'],
      security: [{ authentik: [] }, {}],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SAMLMetadataSchema) },
            'application/xml': { schema: resolver(SAMLMetadataSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'Provider has no application assigned' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        download: z.stringbool().exactOptional(),
        force_binding: ForceBindingEnumSchema.meta({
          description: 'Optionally force the metadata to only include one binding.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/wsfed/:id/preview_user/',
    describeRoute({
      operationId: 'providers_wsfed_preview_user_retrieve',
      description: 'Preview user data for provider',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PropertyMappingPreviewSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        for_user: z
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
  .get(
    '/providers/wsfed/:id/used_by/',
    describeRoute({
      operationId: 'providers_wsfed_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['providers'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
