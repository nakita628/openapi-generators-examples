import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BindingTypeEnumSchema,
  DigestAlgorithmEnumSchema,
  GroupKerberosSourceConnectionSchema,
  GroupKerberosSourceConnectionRequestSchema,
  GroupLDAPSourceConnectionSchema,
  GroupLDAPSourceConnectionRequestSchema,
  GroupMatchingModeEnumSchema,
  GroupOAuthSourceConnectionSchema,
  GroupOAuthSourceConnectionRequestSchema,
  GroupPlexSourceConnectionSchema,
  GroupPlexSourceConnectionRequestSchema,
  GroupSAMLSourceConnectionSchema,
  GroupSAMLSourceConnectionRequestSchema,
  GroupSourceConnectionSchema,
  GroupSourceConnectionRequestSchema,
  GroupTelegramSourceConnectionSchema,
  GroupTelegramSourceConnectionRequestSchema,
  KadminTypeEnumSchema,
  KerberosSourceSchema,
  KerberosSourceRequestSchema,
  LDAPDebugSchema,
  LDAPSourceSchema,
  LDAPSourceRequestSchema,
  OAuthSourceSchema,
  OAuthSourceRequestSchema,
  PaginatedGroupKerberosSourceConnectionListSchema,
  PaginatedGroupLDAPSourceConnectionListSchema,
  PaginatedGroupOAuthSourceConnectionListSchema,
  PaginatedGroupPlexSourceConnectionListSchema,
  PaginatedGroupSAMLSourceConnectionListSchema,
  PaginatedGroupSourceConnectionListSchema,
  PaginatedGroupTelegramSourceConnectionListSchema,
  PaginatedKerberosSourceListSchema,
  PaginatedLDAPSourceListSchema,
  PaginatedOAuthSourceListSchema,
  PaginatedPlexSourceListSchema,
  PaginatedSAMLSourceListSchema,
  PaginatedSCIMSourceGroupListSchema,
  PaginatedSCIMSourceListSchema,
  PaginatedSCIMSourceUserListSchema,
  PaginatedSourceListSchema,
  PaginatedTelegramSourceListSchema,
  PaginatedUserKerberosSourceConnectionListSchema,
  PaginatedUserLDAPSourceConnectionListSchema,
  PaginatedUserOAuthSourceConnectionListSchema,
  PaginatedUserPlexSourceConnectionListSchema,
  PaginatedUserSAMLSourceConnectionListSchema,
  PaginatedUserSourceConnectionListSchema,
  PaginatedUserTelegramSourceConnectionListSchema,
  PatchedGroupKerberosSourceConnectionRequestSchema,
  PatchedGroupLDAPSourceConnectionRequestSchema,
  PatchedGroupOAuthSourceConnectionRequestSchema,
  PatchedGroupPlexSourceConnectionRequestSchema,
  PatchedGroupSAMLSourceConnectionRequestSchema,
  PatchedGroupSourceConnectionRequestSchema,
  PatchedGroupTelegramSourceConnectionRequestSchema,
  PatchedKerberosSourceRequestSchema,
  PatchedLDAPSourceRequestSchema,
  PatchedOAuthSourceRequestSchema,
  PatchedPlexSourceRequestSchema,
  PatchedSAMLSourceRequestSchema,
  PatchedSCIMSourceGroupRequestSchema,
  PatchedSCIMSourceRequestSchema,
  PatchedSCIMSourceUserRequestSchema,
  PatchedTelegramSourceRequestSchema,
  PatchedUserKerberosSourceConnectionRequestSchema,
  PatchedUserLDAPSourceConnectionRequestSchema,
  PatchedUserOAuthSourceConnectionRequestSchema,
  PatchedUserPlexSourceConnectionRequestSchema,
  PatchedUserSAMLSourceConnectionRequestSchema,
  PatchedUserSourceConnectionRequestSchema,
  PatchedUserTelegramSourceConnectionRequestSchema,
  PlexSourceSchema,
  PlexSourceRequestSchema,
  PlexTokenRedeemRequestSchema,
  PolicyEngineModeSchema,
  RedirectChallengeSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLSourceSchema,
  SAMLSourceRequestSchema,
  SCIMSourceSchema,
  SCIMSourceGroupSchema,
  SCIMSourceGroupRequestSchema,
  SCIMSourceRequestSchema,
  SCIMSourceUserSchema,
  SCIMSourceUserRequestSchema,
  ServiceBindMethodEnumSchema,
  SignatureAlgorithmEnumSchema,
  SourceSchema,
  SourceTypeSchema,
  SyncStatusSchema,
  TelegramAuthRequestSchema,
  TelegramSourceSchema,
  TelegramSourceRequestSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserKerberosSourceConnectionSchema,
  UserKerberosSourceConnectionRequestSchema,
  UserLDAPSourceConnectionSchema,
  UserLDAPSourceConnectionRequestSchema,
  UserMatchingModeEnumSchema,
  UserOAuthSourceConnectionSchema,
  UserOAuthSourceConnectionRequestSchema,
  UserPlexSourceConnectionSchema,
  UserPlexSourceConnectionRequestSchema,
  UserSAMLSourceConnectionSchema,
  UserSAMLSourceConnectionRequestSchema,
  UserSettingSchema,
  UserSourceConnectionSchema,
  UserSourceConnectionRequestSchema,
  UserTelegramSourceConnectionSchema,
  UserTelegramSourceConnectionRequestSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const sourcesHandler = new Hono()
  .get(
    '/sources/all/',
    describeRoute({
      operationId: 'sources_all_list',
      description: 'Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSourceListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        managed: z.string().exactOptional(),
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
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/all/:slug/',
    describeRoute({
      operationId: 'sources_all_retrieve',
      description: 'Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/all/:slug/',
    describeRoute({
      operationId: 'sources_all_destroy',
      description: 'Prevent deletion of built-in sources',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/all/:slug/used_by/',
    describeRoute({
      operationId: 'sources_all_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/all/types/',
    describeRoute({
      operationId: 'sources_all_types_list',
      description: 'Get all creatable types',
      tags: ['sources'],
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
    '/sources/all/user_settings/',
    describeRoute({
      operationId: 'sources_all_user_settings_list',
      description: 'Get all sources the user can configure',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UserSettingSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/all/',
    describeRoute({
      operationId: 'sources_group_connections_all_list',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedGroupSourceConnectionListSchema) },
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
        group: z.uuid().exactOptional(),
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
        source__slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/all/:id/',
    describeRoute({
      operationId: 'sources_group_connections_all_retrieve',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSourceConnectionSchema) } },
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
    '/sources/group_connections/all/:id/',
    describeRoute({
      operationId: 'sources_group_connections_all_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSourceConnectionSchema) } },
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
    validator('json', GroupSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/all/:id/',
    describeRoute({
      operationId: 'sources_group_connections_all_destroy',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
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
    '/sources/group_connections/all/:id/',
    describeRoute({
      operationId: 'sources_group_connections_all_partial_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSourceConnectionSchema) } },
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
    validator('json', PatchedGroupSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/all/:id/used_by/',
    describeRoute({
      operationId: 'sources_group_connections_all_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/group_connections/kerberos/',
    describeRoute({
      operationId: 'sources_group_connections_kerberos_list',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedGroupKerberosSourceConnectionListSchema),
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
        group: z.uuid().exactOptional(),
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
        source__slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/kerberos/',
    describeRoute({
      operationId: 'sources_group_connections_kerberos_create',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(GroupKerberosSourceConnectionSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GroupKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/kerberos/:id/',
    describeRoute({
      operationId: 'sources_group_connections_kerberos_retrieve',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GroupKerberosSourceConnectionSchema) },
          },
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
    '/sources/group_connections/kerberos/:id/',
    describeRoute({
      operationId: 'sources_group_connections_kerberos_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GroupKerberosSourceConnectionSchema) },
          },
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
    validator('json', GroupKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/kerberos/:id/',
    describeRoute({
      operationId: 'sources_group_connections_kerberos_destroy',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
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
    '/sources/group_connections/kerberos/:id/',
    describeRoute({
      operationId: 'sources_group_connections_kerberos_partial_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GroupKerberosSourceConnectionSchema) },
          },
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
    validator('json', PatchedGroupKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/kerberos/:id/used_by/',
    describeRoute({
      operationId: 'sources_group_connections_kerberos_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/group_connections/ldap/',
    describeRoute({
      operationId: 'sources_group_connections_ldap_list',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedGroupLDAPSourceConnectionListSchema) },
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
        group: z.uuid().exactOptional(),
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
        source__slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/ldap/',
    describeRoute({
      operationId: 'sources_group_connections_ldap_create',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupLDAPSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GroupLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/ldap/:id/',
    describeRoute({
      operationId: 'sources_group_connections_ldap_retrieve',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupLDAPSourceConnectionSchema) } },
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
    '/sources/group_connections/ldap/:id/',
    describeRoute({
      operationId: 'sources_group_connections_ldap_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupLDAPSourceConnectionSchema) } },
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
    validator('json', GroupLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/ldap/:id/',
    describeRoute({
      operationId: 'sources_group_connections_ldap_destroy',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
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
    '/sources/group_connections/ldap/:id/',
    describeRoute({
      operationId: 'sources_group_connections_ldap_partial_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupLDAPSourceConnectionSchema) } },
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
    validator('json', PatchedGroupLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/ldap/:id/used_by/',
    describeRoute({
      operationId: 'sources_group_connections_ldap_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/group_connections/oauth/',
    describeRoute({
      operationId: 'sources_group_connections_oauth_list',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedGroupOAuthSourceConnectionListSchema) },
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
        group: z.uuid().exactOptional(),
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
        source__slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/oauth/',
    describeRoute({
      operationId: 'sources_group_connections_oauth_create',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupOAuthSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GroupOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/oauth/:id/',
    describeRoute({
      operationId: 'sources_group_connections_oauth_retrieve',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupOAuthSourceConnectionSchema) } },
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
    '/sources/group_connections/oauth/:id/',
    describeRoute({
      operationId: 'sources_group_connections_oauth_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupOAuthSourceConnectionSchema) } },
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
    validator('json', GroupOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/oauth/:id/',
    describeRoute({
      operationId: 'sources_group_connections_oauth_destroy',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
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
    '/sources/group_connections/oauth/:id/',
    describeRoute({
      operationId: 'sources_group_connections_oauth_partial_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupOAuthSourceConnectionSchema) } },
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
    validator('json', PatchedGroupOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/oauth/:id/used_by/',
    describeRoute({
      operationId: 'sources_group_connections_oauth_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/group_connections/plex/',
    describeRoute({
      operationId: 'sources_group_connections_plex_list',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedGroupPlexSourceConnectionListSchema) },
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
        group: z.uuid().exactOptional(),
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
        source__slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/plex/',
    describeRoute({
      operationId: 'sources_group_connections_plex_create',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupPlexSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GroupPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/plex/:id/',
    describeRoute({
      operationId: 'sources_group_connections_plex_retrieve',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupPlexSourceConnectionSchema) } },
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
    '/sources/group_connections/plex/:id/',
    describeRoute({
      operationId: 'sources_group_connections_plex_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupPlexSourceConnectionSchema) } },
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
    validator('json', GroupPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/plex/:id/',
    describeRoute({
      operationId: 'sources_group_connections_plex_destroy',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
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
    '/sources/group_connections/plex/:id/',
    describeRoute({
      operationId: 'sources_group_connections_plex_partial_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupPlexSourceConnectionSchema) } },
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
    validator('json', PatchedGroupPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/plex/:id/used_by/',
    describeRoute({
      operationId: 'sources_group_connections_plex_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/group_connections/saml/',
    describeRoute({
      operationId: 'sources_group_connections_saml_list',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedGroupSAMLSourceConnectionListSchema) },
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
        group: z.uuid().exactOptional(),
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
        source__slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/saml/',
    describeRoute({
      operationId: 'sources_group_connections_saml_create',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupSAMLSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GroupSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/saml/:id/',
    describeRoute({
      operationId: 'sources_group_connections_saml_retrieve',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSAMLSourceConnectionSchema) } },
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
    '/sources/group_connections/saml/:id/',
    describeRoute({
      operationId: 'sources_group_connections_saml_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSAMLSourceConnectionSchema) } },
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
    validator('json', GroupSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/saml/:id/',
    describeRoute({
      operationId: 'sources_group_connections_saml_destroy',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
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
    '/sources/group_connections/saml/:id/',
    describeRoute({
      operationId: 'sources_group_connections_saml_partial_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSAMLSourceConnectionSchema) } },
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
    validator('json', PatchedGroupSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/saml/:id/used_by/',
    describeRoute({
      operationId: 'sources_group_connections_saml_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/group_connections/telegram/',
    describeRoute({
      operationId: 'sources_group_connections_telegram_list',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedGroupTelegramSourceConnectionListSchema),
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
        group: z.uuid().exactOptional(),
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
        source__slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/telegram/',
    describeRoute({
      operationId: 'sources_group_connections_telegram_create',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(GroupTelegramSourceConnectionSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GroupTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/telegram/:id/',
    describeRoute({
      operationId: 'sources_group_connections_telegram_retrieve',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GroupTelegramSourceConnectionSchema) },
          },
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
    '/sources/group_connections/telegram/:id/',
    describeRoute({
      operationId: 'sources_group_connections_telegram_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GroupTelegramSourceConnectionSchema) },
          },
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
    validator('json', GroupTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/telegram/:id/',
    describeRoute({
      operationId: 'sources_group_connections_telegram_destroy',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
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
    '/sources/group_connections/telegram/:id/',
    describeRoute({
      operationId: 'sources_group_connections_telegram_partial_update',
      description: 'Group-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GroupTelegramSourceConnectionSchema) },
          },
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
    validator('json', PatchedGroupTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/telegram/:id/used_by/',
    describeRoute({
      operationId: 'sources_group_connections_telegram_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/kerberos/',
    describeRoute({
      operationId: 'sources_kerberos_list',
      description: 'Kerberos Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedKerberosSourceListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        enabled: z.stringbool().exactOptional(),
        kadmin_type: KadminTypeEnumSchema.meta({
          description: 'KAdmin server type\n\n',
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
        password_login_update_internal_password: z.stringbool().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        realm: z.string().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        spnego_server_name: z.string().exactOptional(),
        sync_principal: z.string().exactOptional(),
        sync_users: z.stringbool().exactOptional(),
        sync_users_password: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/kerberos/',
    describeRoute({
      operationId: 'sources_kerberos_create',
      description: 'Kerberos Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(KerberosSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', KerberosSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/kerberos/:slug/',
    describeRoute({
      operationId: 'sources_kerberos_retrieve',
      description: 'Kerberos Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KerberosSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/kerberos/:slug/',
    describeRoute({
      operationId: 'sources_kerberos_update',
      description: 'Kerberos Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KerberosSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', KerberosSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/kerberos/:slug/',
    describeRoute({
      operationId: 'sources_kerberos_destroy',
      description: 'Kerberos Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/kerberos/:slug/',
    describeRoute({
      operationId: 'sources_kerberos_partial_update',
      description: 'Kerberos Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KerberosSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', PatchedKerberosSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/kerberos/:slug/sync/status/',
    describeRoute({
      operationId: 'sources_kerberos_sync_status_retrieve',
      description: "Get provider's sync status",
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/kerberos/:slug/used_by/',
    describeRoute({
      operationId: 'sources_kerberos_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/',
    describeRoute({
      operationId: 'sources_ldap_list',
      description: 'LDAP Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedLDAPSourceListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        additional_group_dn: z.string().exactOptional(),
        additional_user_dn: z.string().exactOptional(),
        base_dn: z.string().exactOptional(),
        bind_cn: z.string().exactOptional(),
        client_certificate: z.uuid().exactOptional(),
        delete_not_found_objects: z.stringbool().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        group_membership_field: z.string().exactOptional(),
        group_object_filter: z.string().exactOptional(),
        group_property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        lookup_groups_from_user: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        object_uniqueness_field: z.string().exactOptional(),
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
        password_login_update_internal_password: z.stringbool().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        peer_certificate: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        server_uri: z.string().exactOptional(),
        service_bind_method: ServiceBindMethodEnumSchema.meta({
          description: 'Authentication method used for LDAP synchronization and writeback.\n\n',
        }).exactOptional(),
        slug: z.string().exactOptional(),
        sni: z.stringbool().exactOptional(),
        start_tls: z.stringbool().exactOptional(),
        sync_group_hierarchy: z.stringbool().exactOptional(),
        sync_groups: z.stringbool().exactOptional(),
        sync_parent_group: z.uuid().exactOptional(),
        sync_users: z.stringbool().exactOptional(),
        sync_users_password: z.stringbool().exactOptional(),
        user_membership_attribute: z.string().exactOptional(),
        user_object_filter: z.string().exactOptional(),
        user_property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/ldap/',
    describeRoute({
      operationId: 'sources_ldap_create',
      description: 'LDAP Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LDAPSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', LDAPSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/',
    describeRoute({
      operationId: 'sources_ldap_retrieve',
      description: 'LDAP Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LDAPSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/ldap/:slug/',
    describeRoute({
      operationId: 'sources_ldap_update',
      description: 'LDAP Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LDAPSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', LDAPSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/ldap/:slug/',
    describeRoute({
      operationId: 'sources_ldap_destroy',
      description: 'LDAP Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/ldap/:slug/',
    describeRoute({
      operationId: 'sources_ldap_partial_update',
      description: 'LDAP Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LDAPSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', PatchedLDAPSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/debug/',
    describeRoute({
      operationId: 'sources_ldap_debug_retrieve',
      description: 'Get raw LDAP data to debug',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LDAPDebugSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/sync/status/',
    describeRoute({
      operationId: 'sources_ldap_sync_status_retrieve',
      description: "Get provider's sync status",
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/used_by/',
    describeRoute({
      operationId: 'sources_ldap_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/',
    describeRoute({
      operationId: 'sources_oauth_list',
      description: 'Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedOAuthSourceListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        access_token_url: z.string().exactOptional(),
        additional_scopes: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authorization_url: z.string().exactOptional(),
        consumer_key: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
        }).exactOptional(),
        has_jwks: z.stringbool().exactOptional(),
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
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        profile_url: z.string().exactOptional(),
        provider_type: z.string().exactOptional(),
        request_token_url: z.string().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/oauth/',
    describeRoute({
      operationId: 'sources_oauth_create',
      description: 'Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(OAuthSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', OAuthSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/:slug/',
    describeRoute({
      operationId: 'sources_oauth_retrieve',
      description: 'Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuthSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/oauth/:slug/',
    describeRoute({
      operationId: 'sources_oauth_update',
      description: 'Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuthSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', OAuthSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/oauth/:slug/',
    describeRoute({
      operationId: 'sources_oauth_destroy',
      description: 'Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/oauth/:slug/',
    describeRoute({
      operationId: 'sources_oauth_partial_update',
      description: 'Source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuthSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', PatchedOAuthSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/:slug/used_by/',
    describeRoute({
      operationId: 'sources_oauth_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/source_types/',
    describeRoute({
      operationId: 'sources_oauth_source_types_list',
      description:
        "Get all creatable source types. If ?name is set, only returns the type for <name>.\nIf <name> isn't found, returns the default type.",
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SourceTypeSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/plex/',
    describeRoute({
      operationId: 'sources_plex_list',
      description: 'Plex source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedPlexSourceListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        allow_friends: z.stringbool().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        client_id: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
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
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/plex/',
    describeRoute({
      operationId: 'sources_plex_create',
      description: 'Plex source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PlexSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PlexSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/plex/:slug/',
    describeRoute({
      operationId: 'sources_plex_retrieve',
      description: 'Plex source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlexSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/plex/:slug/',
    describeRoute({
      operationId: 'sources_plex_update',
      description: 'Plex source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlexSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', PlexSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/plex/:slug/',
    describeRoute({
      operationId: 'sources_plex_destroy',
      description: 'Plex source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/plex/:slug/',
    describeRoute({
      operationId: 'sources_plex_partial_update',
      description: 'Plex source Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlexSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', PatchedPlexSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/plex/:slug/used_by/',
    describeRoute({
      operationId: 'sources_plex_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/plex/redeem_token/',
    describeRoute({
      operationId: 'sources_plex_redeem_token_create',
      description:
        "Redeem a plex token, check it's access to resources against what's allowed\nfor the source, and redirect to an authentication/enrollment flow.",
      tags: ['sources'],
      security: [{ authentik: [] }, {}],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RedirectChallengeSchema) } },
          description: '',
        },
        '400': { description: 'Token not found' },
        '403': { description: 'Access denied' },
      },
    }),
    validator('query', z.object({ slug: z.string().exactOptional() })),
    validator('json', PlexTokenRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/plex/redeem_token_authenticated/',
    describeRoute({
      operationId: 'sources_plex_redeem_token_authenticated_create',
      description: 'Redeem a plex token for an authenticated user, creating a connection',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': { description: 'Token not found' },
        '403': { description: 'Access denied' },
      },
    }),
    validator('query', z.object({ slug: z.string().exactOptional() })),
    validator('json', PlexTokenRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/',
    describeRoute({
      operationId: 'sources_saml_list',
      description: 'SAMLSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSAMLSourceListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        allow_idp_initiated: z.stringbool().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        binding_type: BindingTypeEnumSchema.exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        enabled: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        force_authn: z.stringbool().exactOptional(),
        issuer_override: z.string().exactOptional(),
        managed: z.string().exactOptional(),
        name: z.string().exactOptional(),
        name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
          description:
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
        }).exactOptional(),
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
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        pre_authentication_flow: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signed_assertion: z.stringbool().exactOptional(),
        signed_response: z.stringbool().exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        slo_url: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        sso_url: z.string().exactOptional(),
        temporary_user_delete_after: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/saml/',
    describeRoute({
      operationId: 'sources_saml_create',
      description: 'SAMLSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SAMLSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SAMLSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/:slug/',
    describeRoute({
      operationId: 'sources_saml_retrieve',
      description: 'SAMLSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SAMLSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/saml/:slug/',
    describeRoute({
      operationId: 'sources_saml_update',
      description: 'SAMLSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SAMLSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', SAMLSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/saml/:slug/',
    describeRoute({
      operationId: 'sources_saml_destroy',
      description: 'SAMLSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/saml/:slug/',
    describeRoute({
      operationId: 'sources_saml_partial_update',
      description: 'SAMLSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SAMLSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', PatchedSAMLSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/:slug/metadata/',
    describeRoute({
      operationId: 'sources_saml_metadata_retrieve',
      description: 'Return metadata as XML string',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SAMLMetadataSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/:slug/used_by/',
    describeRoute({
      operationId: 'sources_saml_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim/',
    describeRoute({
      operationId: 'sources_scim_list',
      description: 'SCIMSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSCIMSourceListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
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
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/scim/',
    describeRoute({
      operationId: 'sources_scim_create',
      description: 'SCIMSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SCIMSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SCIMSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim/:slug/',
    describeRoute({
      operationId: 'sources_scim_retrieve',
      description: 'SCIMSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/scim/:slug/',
    describeRoute({
      operationId: 'sources_scim_update',
      description: 'SCIMSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', SCIMSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/scim/:slug/',
    describeRoute({
      operationId: 'sources_scim_destroy',
      description: 'SCIMSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/scim/:slug/',
    describeRoute({
      operationId: 'sources_scim_partial_update',
      description: 'SCIMSource Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', PatchedSCIMSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim/:slug/used_by/',
    describeRoute({
      operationId: 'sources_scim_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_groups/',
    describeRoute({
      operationId: 'sources_scim_groups_list',
      description: 'SCIMSourceGroup Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSCIMSourceGroupListSchema) } },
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/scim_groups/',
    describeRoute({
      operationId: 'sources_scim_groups_create',
      description: 'SCIMSourceGroup Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SCIMSourceGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SCIMSourceGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_groups/:id/',
    describeRoute({
      operationId: 'sources_scim_groups_retrieve',
      description: 'SCIMSourceGroup Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/scim_groups/:id/',
    describeRoute({
      operationId: 'sources_scim_groups_update',
      description: 'SCIMSourceGroup Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', SCIMSourceGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/scim_groups/:id/',
    describeRoute({
      operationId: 'sources_scim_groups_destroy',
      description: 'SCIMSourceGroup Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/scim_groups/:id/',
    describeRoute({
      operationId: 'sources_scim_groups_partial_update',
      description: 'SCIMSourceGroup Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceGroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', PatchedSCIMSourceGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_groups/:id/used_by/',
    describeRoute({
      operationId: 'sources_scim_groups_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_users/',
    describeRoute({
      operationId: 'sources_scim_users_list',
      description: 'SCIMSourceUser Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSCIMSourceUserListSchema) } },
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
    '/sources/scim_users/',
    describeRoute({
      operationId: 'sources_scim_users_create',
      description: 'SCIMSourceUser Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SCIMSourceUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SCIMSourceUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_users/:id/',
    describeRoute({
      operationId: 'sources_scim_users_retrieve',
      description: 'SCIMSourceUser Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/scim_users/:id/',
    describeRoute({
      operationId: 'sources_scim_users_update',
      description: 'SCIMSourceUser Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', SCIMSourceUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/scim_users/:id/',
    describeRoute({
      operationId: 'sources_scim_users_destroy',
      description: 'SCIMSourceUser Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/scim_users/:id/',
    describeRoute({
      operationId: 'sources_scim_users_partial_update',
      description: 'SCIMSourceUser Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SCIMSourceUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', PatchedSCIMSourceUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_users/:id/used_by/',
    describeRoute({
      operationId: 'sources_scim_users_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/telegram/',
    describeRoute({
      operationId: 'sources_telegram_list',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedTelegramSourceListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        authentication_flow: z.uuid().exactOptional(),
        bot_username: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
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
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        request_message_access: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/telegram/',
    describeRoute({
      operationId: 'sources_telegram_create',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TelegramSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', TelegramSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/telegram/:slug/',
    describeRoute({
      operationId: 'sources_telegram_retrieve',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TelegramSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/telegram/:slug/',
    describeRoute({
      operationId: 'sources_telegram_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TelegramSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', TelegramSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/telegram/:slug/',
    describeRoute({
      operationId: 'sources_telegram_destroy',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/telegram/:slug/',
    describeRoute({
      operationId: 'sources_telegram_partial_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TelegramSourceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', PatchedTelegramSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/telegram/:slug/connect_user/',
    describeRoute({
      operationId: 'sources_telegram_connect_user_create',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserTelegramSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': { description: 'Access denied' },
      },
    }),
    validator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    validator('json', TelegramAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/telegram/:slug/used_by/',
    describeRoute({
      operationId: 'sources_telegram_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/all/',
    describeRoute({
      operationId: 'sources_user_connections_all_list',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedUserSourceConnectionListSchema) },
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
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
    '/sources/user_connections/all/:id/',
    describeRoute({
      operationId: 'sources_user_connections_all_retrieve',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSourceConnectionSchema) } },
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
    '/sources/user_connections/all/:id/',
    describeRoute({
      operationId: 'sources_user_connections_all_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSourceConnectionSchema) } },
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
    validator('json', UserSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/all/:id/',
    describeRoute({
      operationId: 'sources_user_connections_all_destroy',
      description: 'User-source connection Viewset',
      tags: ['sources'],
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
    '/sources/user_connections/all/:id/',
    describeRoute({
      operationId: 'sources_user_connections_all_partial_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSourceConnectionSchema) } },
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
    validator('json', PatchedUserSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/all/:id/used_by/',
    describeRoute({
      operationId: 'sources_user_connections_all_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/user_connections/kerberos/',
    describeRoute({
      operationId: 'sources_user_connections_kerberos_list',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedUserKerberosSourceConnectionListSchema),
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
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
    '/sources/user_connections/kerberos/',
    describeRoute({
      operationId: 'sources_user_connections_kerberos_create',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserKerberosSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/kerberos/:id/',
    describeRoute({
      operationId: 'sources_user_connections_kerberos_retrieve',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserKerberosSourceConnectionSchema) } },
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
    '/sources/user_connections/kerberos/:id/',
    describeRoute({
      operationId: 'sources_user_connections_kerberos_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserKerberosSourceConnectionSchema) } },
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
    validator('json', UserKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/kerberos/:id/',
    describeRoute({
      operationId: 'sources_user_connections_kerberos_destroy',
      description: 'User-source connection Viewset',
      tags: ['sources'],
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
    '/sources/user_connections/kerberos/:id/',
    describeRoute({
      operationId: 'sources_user_connections_kerberos_partial_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserKerberosSourceConnectionSchema) } },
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
    validator('json', PatchedUserKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/kerberos/:id/used_by/',
    describeRoute({
      operationId: 'sources_user_connections_kerberos_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/user_connections/ldap/',
    describeRoute({
      operationId: 'sources_user_connections_ldap_list',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedUserLDAPSourceConnectionListSchema) },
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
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
    '/sources/user_connections/ldap/',
    describeRoute({
      operationId: 'sources_user_connections_ldap_create',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserLDAPSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/ldap/:id/',
    describeRoute({
      operationId: 'sources_user_connections_ldap_retrieve',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLDAPSourceConnectionSchema) } },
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
    '/sources/user_connections/ldap/:id/',
    describeRoute({
      operationId: 'sources_user_connections_ldap_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLDAPSourceConnectionSchema) } },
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
    validator('json', UserLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/ldap/:id/',
    describeRoute({
      operationId: 'sources_user_connections_ldap_destroy',
      description: 'User-source connection Viewset',
      tags: ['sources'],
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
    '/sources/user_connections/ldap/:id/',
    describeRoute({
      operationId: 'sources_user_connections_ldap_partial_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserLDAPSourceConnectionSchema) } },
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
    validator('json', PatchedUserLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/ldap/:id/used_by/',
    describeRoute({
      operationId: 'sources_user_connections_ldap_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/user_connections/oauth/',
    describeRoute({
      operationId: 'sources_user_connections_oauth_list',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedUserOAuthSourceConnectionListSchema) },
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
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
    '/sources/user_connections/oauth/',
    describeRoute({
      operationId: 'sources_user_connections_oauth_create',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserOAuthSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/oauth/:id/',
    describeRoute({
      operationId: 'sources_user_connections_oauth_retrieve',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserOAuthSourceConnectionSchema) } },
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
    '/sources/user_connections/oauth/:id/',
    describeRoute({
      operationId: 'sources_user_connections_oauth_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserOAuthSourceConnectionSchema) } },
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
    validator('json', UserOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/oauth/:id/',
    describeRoute({
      operationId: 'sources_user_connections_oauth_destroy',
      description: 'User-source connection Viewset',
      tags: ['sources'],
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
    '/sources/user_connections/oauth/:id/',
    describeRoute({
      operationId: 'sources_user_connections_oauth_partial_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserOAuthSourceConnectionSchema) } },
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
    validator('json', PatchedUserOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/oauth/:id/used_by/',
    describeRoute({
      operationId: 'sources_user_connections_oauth_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/user_connections/plex/',
    describeRoute({
      operationId: 'sources_user_connections_plex_list',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedUserPlexSourceConnectionListSchema) },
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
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
    '/sources/user_connections/plex/',
    describeRoute({
      operationId: 'sources_user_connections_plex_create',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserPlexSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/plex/:id/',
    describeRoute({
      operationId: 'sources_user_connections_plex_retrieve',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPlexSourceConnectionSchema) } },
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
    '/sources/user_connections/plex/:id/',
    describeRoute({
      operationId: 'sources_user_connections_plex_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPlexSourceConnectionSchema) } },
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
    validator('json', UserPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/plex/:id/',
    describeRoute({
      operationId: 'sources_user_connections_plex_destroy',
      description: 'User-source connection Viewset',
      tags: ['sources'],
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
    '/sources/user_connections/plex/:id/',
    describeRoute({
      operationId: 'sources_user_connections_plex_partial_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPlexSourceConnectionSchema) } },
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
    validator('json', PatchedUserPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/plex/:id/used_by/',
    describeRoute({
      operationId: 'sources_user_connections_plex_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/user_connections/saml/',
    describeRoute({
      operationId: 'sources_user_connections_saml_list',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedUserSAMLSourceConnectionListSchema) },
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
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
    '/sources/user_connections/saml/',
    describeRoute({
      operationId: 'sources_user_connections_saml_create',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserSAMLSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/saml/:id/',
    describeRoute({
      operationId: 'sources_user_connections_saml_retrieve',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSAMLSourceConnectionSchema) } },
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
    '/sources/user_connections/saml/:id/',
    describeRoute({
      operationId: 'sources_user_connections_saml_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSAMLSourceConnectionSchema) } },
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
    validator('json', UserSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/saml/:id/',
    describeRoute({
      operationId: 'sources_user_connections_saml_destroy',
      description: 'User-source connection Viewset',
      tags: ['sources'],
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
    '/sources/user_connections/saml/:id/',
    describeRoute({
      operationId: 'sources_user_connections_saml_partial_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSAMLSourceConnectionSchema) } },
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
    validator('json', PatchedUserSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/saml/:id/used_by/',
    describeRoute({
      operationId: 'sources_user_connections_saml_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
    '/sources/user_connections/telegram/',
    describeRoute({
      operationId: 'sources_user_connections_telegram_list',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedUserTelegramSourceConnectionListSchema),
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
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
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
    '/sources/user_connections/telegram/',
    describeRoute({
      operationId: 'sources_user_connections_telegram_create',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserTelegramSourceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/telegram/:id/',
    describeRoute({
      operationId: 'sources_user_connections_telegram_retrieve',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserTelegramSourceConnectionSchema) } },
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
    '/sources/user_connections/telegram/:id/',
    describeRoute({
      operationId: 'sources_user_connections_telegram_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserTelegramSourceConnectionSchema) } },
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
    validator('json', UserTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/telegram/:id/',
    describeRoute({
      operationId: 'sources_user_connections_telegram_destroy',
      description: 'User-source connection Viewset',
      tags: ['sources'],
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
    '/sources/user_connections/telegram/:id/',
    describeRoute({
      operationId: 'sources_user_connections_telegram_partial_update',
      description: 'User-source connection Viewset',
      tags: ['sources'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserTelegramSourceConnectionSchema) } },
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
    validator('json', PatchedUserTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/telegram/:id/used_by/',
    describeRoute({
      operationId: 'sources_user_connections_telegram_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['sources'],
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
