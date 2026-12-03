import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplicationSchema,
  ApplicationEntitlementSchema,
  ApplicationEntitlementRequestSchema,
  ApplicationRequestSchema,
  AuthenticatedSessionSchema,
  BrandSchema,
  BrandRequestSchema,
  BulkDeleteSessionResponseSchema,
  CurrentBrandSchema,
  DataExportSchema,
  GroupSchema,
  GroupRequestSchema,
  ImpersonationRequestSchema,
  IntentEnumSchema,
  LinkSchema,
  ObjectAttributeSchema,
  ObjectAttributeRequestSchema,
  PaginatedApplicationEntitlementListSchema,
  PaginatedApplicationListSchema,
  PaginatedAuthenticatedSessionListSchema,
  PaginatedBrandListSchema,
  PaginatedGroupListSchema,
  PaginatedObjectAttributeListSchema,
  PaginatedRequestableTargetListSchema,
  PaginatedTokenListSchema,
  PaginatedUserConsentListSchema,
  PaginatedUserListSchema,
  PatchedApplicationEntitlementRequestSchema,
  PatchedApplicationRequestSchema,
  PatchedBrandRequestSchema,
  PatchedGroupRequestSchema,
  PatchedObjectAttributeRequestSchema,
  PatchedTokenRequestSchema,
  PatchedUserRequestSchema,
  PolicyTestResultSchema,
  SessionUserSchema,
  TokenSchema,
  TokenRequestSchema,
  TokenSetKeyRequestSchema,
  TokenViewSchema,
  TransactionApplicationRequestSchema,
  TransactionApplicationResponseSchema,
  UsedBySchema,
  UserSchema,
  UserAccountLockdownRequestSchema,
  UserAccountRequestSchema,
  UserConsentSchema,
  UserPasswordHashSetRequestSchema,
  UserPasswordSetRequestSchema,
  UserPathSchema,
  UserRecoveryEmailRequestSchema,
  UserRecoveryLinkRequestSchema,
  UserRequestSchema,
  UserServiceAccountRequestSchema,
  UserServiceAccountResponseSchema,
  UserSwitchRequestSchema,
  UserSwitchResponseSchema,
  UserTypeEnumSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const coreHandler = new Hono()
  .get(
    '/core/application_entitlements/',
    describeRoute({
      operationId: 'core_application_entitlements_list',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedApplicationEntitlementListSchema) },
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
        app: z.uuid().exactOptional(),
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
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
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/application_entitlements/',
    describeRoute({
      operationId: 'core_application_entitlements_create',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ApplicationEntitlementSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', ApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/',
    describeRoute({
      operationId: 'core_application_entitlements_retrieve',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationEntitlementSchema) } },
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
    '/core/application_entitlements/:pbm_uuid/',
    describeRoute({
      operationId: 'core_application_entitlements_update',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationEntitlementSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    validator('json', ApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/application_entitlements/:pbm_uuid/',
    describeRoute({
      operationId: 'core_application_entitlements_destroy',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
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
    '/core/application_entitlements/:pbm_uuid/',
    describeRoute({
      operationId: 'core_application_entitlements_partial_update',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationEntitlementSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    validator('json', PatchedApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/used_by/',
    describeRoute({
      operationId: 'core_application_entitlements_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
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
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/requestable/',
    describeRoute({
      operationId: 'core_application_entitlements_requestable_list',
      description: 'List application entitlements which the current user can request access to',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedRequestableTargetListSchema) },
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
        app: z.uuid().exactOptional(),
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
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
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/',
    describeRoute({
      operationId: 'core_applications_list',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedApplicationListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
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
        slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/applications/',
    describeRoute({
      operationId: 'core_applications_create',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/:slug/',
    describeRoute({
      operationId: 'core_applications_retrieve',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/applications/:slug/',
    describeRoute({
      operationId: 'core_applications_update',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    validator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/applications/:slug/',
    describeRoute({
      operationId: 'core_applications_destroy',
      description: 'Application Viewset',
      tags: ['core'],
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
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/applications/:slug/',
    describeRoute({
      operationId: 'core_applications_partial_update',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    validator('json', PatchedApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/:slug/check_access/',
    describeRoute({
      operationId: 'core_applications_check_access_retrieve',
      description: 'Check access to a single application by slug',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicyTestResultSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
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
    '/core/applications/:slug/used_by/',
    describeRoute({
      operationId: 'core_applications_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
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
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/@accessible/',
    describeRoute({
      operationId: 'core_applications_accessible_list',
      description: 'List applications the user passes policies for, regardless of RBAC permissions',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedApplicationListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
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
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        name: z.string().exactOptional(),
        only_with_launch_url: z.stringbool().exactOptional(),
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
        slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/requestable/',
    describeRoute({
      operationId: 'core_applications_requestable_list',
      description: 'List applications which the current user can request access to',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedApplicationListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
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
        slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/',
    describeRoute({
      operationId: 'core_authenticated_sessions_list',
      description: 'AuthenticatedSession Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedAuthenticatedSessionListSchema) },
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
        session__last_ip: z.string().exactOptional(),
        session__last_user_agent: z.string().exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/:uuid/',
    describeRoute({
      operationId: 'core_authenticated_sessions_retrieve',
      description: 'AuthenticatedSession Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticatedSessionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/authenticated_sessions/:uuid/',
    describeRoute({
      operationId: 'core_authenticated_sessions_destroy',
      description: 'AuthenticatedSession Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/:uuid/used_by/',
    describeRoute({
      operationId: 'core_authenticated_sessions_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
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
    validator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/authenticated_sessions/bulk_delete/',
    describeRoute({
      operationId: 'core_authenticated_sessions_bulk_delete_destroy',
      description: 'Bulk revoke all sessions for multiple users',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BulkDeleteSessionResponseSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        user_pks: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/',
    describeRoute({
      operationId: 'core_brands_list',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedBrandListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        brand_uuid: z.uuid().exactOptional(),
        branding_default_flow_background: z.string().exactOptional(),
        branding_favicon: z.string().exactOptional(),
        branding_logo: z.string().exactOptional(),
        branding_title: z.string().exactOptional(),
        client_certificates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        default: z.stringbool().exactOptional(),
        domain: z.string().exactOptional(),
        flow_authentication: z.uuid().exactOptional(),
        flow_device_code: z.uuid().exactOptional(),
        flow_invalidation: z.uuid().exactOptional(),
        flow_lockdown: z.uuid().exactOptional(),
        flow_recovery: z.uuid().exactOptional(),
        flow_request: z.uuid().exactOptional(),
        flow_unenrollment: z.uuid().exactOptional(),
        flow_user_settings: z.uuid().exactOptional(),
        flow_user_switch: z.uuid().exactOptional(),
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
        web_certificate: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/brands/',
    describeRoute({
      operationId: 'core_brands_create',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BrandSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', BrandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/:brand_uuid/',
    describeRoute({
      operationId: 'core_brands_retrieve',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BrandSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ brand_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/brands/:brand_uuid/',
    describeRoute({
      operationId: 'core_brands_update',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BrandSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ brand_uuid: z.uuid() })),
    validator('json', BrandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/brands/:brand_uuid/',
    describeRoute({
      operationId: 'core_brands_destroy',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ brand_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/brands/:brand_uuid/',
    describeRoute({
      operationId: 'core_brands_partial_update',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BrandSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ brand_uuid: z.uuid() })),
    validator('json', PatchedBrandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/:brand_uuid/used_by/',
    describeRoute({
      operationId: 'core_brands_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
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
    validator('param', z.object({ brand_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/current/',
    describeRoute({
      operationId: 'core_brands_current_retrieve',
      description: 'Get current brand',
      tags: ['core'],
      security: [{ authentik: [] }, {}],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CurrentBrandSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/groups/',
    describeRoute({
      operationId: 'core_groups_list',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedGroupListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        include_children: z.stringbool().default(false).exactOptional(),
        include_inherited_roles: z.stringbool().default(false).exactOptional(),
        include_parents: z.stringbool().default(false).exactOptional(),
        include_users: z.stringbool().default(true).exactOptional(),
        is_superuser: z.stringbool().exactOptional(),
        members_by_pk: z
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
        members_by_username: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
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
    '/core/groups/',
    describeRoute({
      operationId: 'core_groups_create',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/groups/:group_uuid/',
    describeRoute({
      operationId: 'core_groups_retrieve',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ group_uuid: z.uuid() })),
    validator(
      'query',
      z.object({
        include_children: z.stringbool().default(false).exactOptional(),
        include_inherited_roles: z.stringbool().default(false).exactOptional(),
        include_parents: z.stringbool().default(false).exactOptional(),
        include_users: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/groups/:group_uuid/',
    describeRoute({
      operationId: 'core_groups_update',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ group_uuid: z.uuid() })),
    validator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/groups/:group_uuid/',
    describeRoute({
      operationId: 'core_groups_destroy',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ group_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/groups/:group_uuid/',
    describeRoute({
      operationId: 'core_groups_partial_update',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ group_uuid: z.uuid() })),
    validator('json', PatchedGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/:group_uuid/add_user/',
    describeRoute({
      operationId: 'core_groups_add_user_create',
      description: 'Add user to group',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'User added' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'User not found' },
      },
    }),
    validator('param', z.object({ group_uuid: z.uuid() })),
    validator('json', UserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/:group_uuid/remove_user/',
    describeRoute({
      operationId: 'core_groups_remove_user_create',
      description: 'Remove user from group',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'User removed' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'User not found' },
      },
    }),
    validator('param', z.object({ group_uuid: z.uuid() })),
    validator('json', UserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/groups/:group_uuid/used_by/',
    describeRoute({
      operationId: 'core_groups_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ group_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/object_attributes/',
    describeRoute({
      operationId: 'core_object_attributes_list',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedObjectAttributeListSchema) } },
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
        object_type__app_label: z.string().exactOptional(),
        object_type__model: z.string().exactOptional(),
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
    '/core/object_attributes/',
    describeRoute({
      operationId: 'core_object_attributes_create',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ObjectAttributeSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', ObjectAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/object_attributes/:attribute_id/',
    describeRoute({
      operationId: 'core_object_attributes_retrieve',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAttributeSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attribute_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/object_attributes/:attribute_id/',
    describeRoute({
      operationId: 'core_object_attributes_update',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAttributeSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attribute_id: z.uuid() })),
    validator('json', ObjectAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/object_attributes/:attribute_id/',
    describeRoute({
      operationId: 'core_object_attributes_destroy',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attribute_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/object_attributes/:attribute_id/',
    describeRoute({
      operationId: 'core_object_attributes_partial_update',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectAttributeSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attribute_id: z.uuid() })),
    validator('json', PatchedObjectAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/',
    describeRoute({
      operationId: 'core_tokens_list',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedTokenListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        expiring: z.stringbool().exactOptional(),
        identifier: z.string().exactOptional(),
        intent: IntentEnumSchema.exactOptional(),
        managed: z.string().exactOptional(),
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
        user__username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/tokens/',
    describeRoute({
      operationId: 'core_tokens_create',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', TokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/',
    describeRoute({
      operationId: 'core_tokens_retrieve',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/tokens/:identifier/',
    describeRoute({
      operationId: 'core_tokens_update',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ identifier: z.string() })),
    validator('json', TokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/tokens/:identifier/',
    describeRoute({
      operationId: 'core_tokens_destroy',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/tokens/:identifier/',
    describeRoute({
      operationId: 'core_tokens_partial_update',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ identifier: z.string() })),
    validator('json', PatchedTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/tokens/:identifier/set_key/',
    describeRoute({
      operationId: 'core_tokens_set_key_create',
      description:
        'Set token key. Action is logged as event. `authentik_core.set_token_key` permission\nis required.',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Successfully changed key' },
        '400': { description: 'Missing key' },
        '403': GenericErrorResponseResponse,
        '404': { description: 'Token not found or expired' },
      },
    }),
    validator('param', z.object({ identifier: z.string() })),
    validator('json', TokenSetKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/used_by/',
    describeRoute({
      operationId: 'core_tokens_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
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
    validator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/view_key/',
    describeRoute({
      operationId: 'core_tokens_view_key_retrieve',
      description: 'Return token key and log access',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenViewSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'Token not found or expired' },
      },
    }),
    validator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/transactional/applications/',
    describeRoute({
      operationId: 'core_transactional_applications_update',
      description: 'Convert data into a blueprint, validate it and apply it',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TransactionApplicationResponseSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', TransactionApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/user_consent/',
    describeRoute({
      operationId: 'core_user_consent_list',
      description: 'UserConsent Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedUserConsentListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        application: z.uuid().exactOptional(),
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
    '/core/user_consent/:id/',
    describeRoute({
      operationId: 'core_user_consent_retrieve',
      description: 'UserConsent Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserConsentSchema) } },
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
    '/core/user_consent/:id/',
    describeRoute({
      operationId: 'core_user_consent_destroy',
      description: 'UserConsent Viewset',
      tags: ['core'],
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
    '/core/user_consent/:id/used_by/',
    describeRoute({
      operationId: 'core_user_consent_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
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
    '/core/users/',
    describeRoute({
      operationId: 'core_users_list',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedUserListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__gt: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__lt: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.string().exactOptional(),
        groups_by_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        groups_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        include_groups: z.stringbool().default(true).exactOptional(),
        include_roles: z.stringbool().default(true).exactOptional(),
        is_active: z.stringbool().exactOptional(),
        is_superuser: z.stringbool().exactOptional(),
        last_login: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__isnull: z.stringbool().exactOptional(),
        last_login__lt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__lt: z.iso.datetime({ offset: true }).exactOptional(),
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
        path: z.string().exactOptional(),
        path_startswith: z.string().exactOptional(),
        roles_by_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        roles_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserTypeEnumSchema),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/',
    describeRoute({
      operationId: 'core_users_create',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/:id/',
    describeRoute({
      operationId: 'core_users_retrieve',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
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
    '/core/users/:id/',
    describeRoute({
      operationId: 'core_users_update',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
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
    validator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/users/:id/',
    describeRoute({
      operationId: 'core_users_destroy',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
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
    '/core/users/:id/',
    describeRoute({
      operationId: 'core_users_partial_update',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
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
    validator('json', PatchedUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/impersonate/',
    describeRoute({
      operationId: 'core_users_impersonate_create',
      description: 'Impersonate a user',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully started impersonation' },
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
    validator('json', ImpersonationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/recovery/',
    describeRoute({
      operationId: 'core_users_recovery_create',
      description: 'Create a temporary link that a user can use to recover their account',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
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
    validator('json', UserRecoveryLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/recovery_email/',
    describeRoute({
      operationId: 'core_users_recovery_email_create',
      description:
        'Send an email with a temporary link that a user can use to recover their account',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully sent recover email' },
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
    validator('json', UserRecoveryEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/set_password/',
    describeRoute({
      operationId: 'core_users_set_password_create',
      description: 'Set password for user',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully changed password' },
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
    validator('json', UserPasswordSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/set_password_hash/',
    describeRoute({
      operationId: 'core_users_set_password_hash_create',
      description:
        "Set a user's password from a pre-hashed Django password value.\n\nSubmit the Django password hash in the shared ``password`` request field.\n\nThis updates authentik's local password verifier only. It does not attempt\nto propagate the password change to LDAP or Kerberos because no raw password\nis available from the request payload.",
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully changed password' },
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
    validator('json', UserPasswordHashSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/:id/used_by/',
    describeRoute({
      operationId: 'core_users_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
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
    '/core/users/account_lockdown/',
    describeRoute({
      operationId: 'core_users_account_lockdown_create',
      description: 'Choose the target account, then return a flow link.',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(LinkSchema),
              examples: {
                LockdownFlowURL: {
                  value: { link: 'https://example.invalid/if/flow/default-account-lockdown/' },
                  summary: 'Lockdown flow URL',
                },
              },
            },
          },
          description: '',
        },
        '400': { description: 'No lockdown flow configured or the flow is not applicable' },
        '403': { description: 'Permission denied (when targeting another user)' },
      },
    }),
    validator('json', UserAccountLockdownRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/export/',
    describeRoute({
      operationId: 'core_users_export_create',
      description:
        'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DataExportSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__gt: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__lt: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.string().exactOptional(),
        groups_by_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        groups_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        is_active: z.stringbool().exactOptional(),
        is_superuser: z.stringbool().exactOptional(),
        last_login: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__isnull: z.stringbool().exactOptional(),
        last_login__lt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__lt: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        path: z.string().exactOptional(),
        path_startswith: z.string().exactOptional(),
        roles_by_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        roles_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserTypeEnumSchema),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/impersonate_end/',
    describeRoute({
      operationId: 'core_users_impersonate_end_retrieve',
      description: 'End Impersonation a user',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully ended impersonation' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/me/',
    describeRoute({
      operationId: 'core_users_me_retrieve',
      description: 'Get information about current user',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SessionUserSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/paths/',
    describeRoute({
      operationId: 'core_users_paths_retrieve',
      description: 'Get all user paths',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPathSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/service_account/',
    describeRoute({
      operationId: 'core_users_service_account_create',
      description: 'Create a new user account that is marked as a service account',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserServiceAccountResponseSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/switch/',
    describeRoute({
      operationId: 'core_users_switch_create',
      description: 'Start browser user switching.',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSwitchResponseSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', z.object({ next: z.string().exactOptional() })),
    validator('json', UserSwitchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
