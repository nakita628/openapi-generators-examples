import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'app?': 'string.uuid',
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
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
    validator('param', type({ pbm_uuid: 'string.uuid' })),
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
    validator('param', type({ pbm_uuid: 'string.uuid' })),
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
    validator('param', type({ pbm_uuid: 'string.uuid' })),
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
    validator('param', type({ pbm_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ pbm_uuid: 'string.uuid' })),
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
      type({
        'app?': 'string.uuid',
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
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
      type({
        'group?': 'string',
        'meta_description?': 'string',
        'meta_launch_url?': 'string',
        'meta_publisher?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'slug?': 'string',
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
      type({ slug: type('string').describe('Internal application name, used in URLs.') }),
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
      type({ slug: type('string').describe('Internal application name, used in URLs.') }),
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
      type({ slug: type('string').describe('Internal application name, used in URLs.') }),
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
      type({ slug: type('string').describe('Internal application name, used in URLs.') }),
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
      type({ slug: type('string').describe('Internal application name, used in URLs.') }),
    ),
    validator(
      'query',
      type({
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({ slug: type('string').describe('Internal application name, used in URLs.') }),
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
      type({
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group?': 'string',
        'meta_description?': 'string',
        'meta_launch_url?': 'string',
        'meta_publisher?': 'string',
        'name?': 'string',
        'only_with_launch_url?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'slug?': 'string',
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
      type({
        'group?': 'string',
        'meta_description?': 'string',
        'meta_launch_url?': 'string',
        'meta_publisher?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'slug?': 'string',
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
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'session__last_ip?': 'string',
        'session__last_user_agent?': 'string',
        'user__username?': 'string',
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
    validator('param', type({ uuid: 'string.uuid' })),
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
    validator('param', type({ uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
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
      type({
        user_pks: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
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
      type({
        'brand_uuid?': 'string.uuid',
        'branding_default_flow_background?': 'string',
        'branding_favicon?': 'string',
        'branding_logo?': 'string',
        'branding_title?': 'string',
        'client_certificates?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'domain?': 'string',
        'flow_authentication?': 'string.uuid',
        'flow_device_code?': 'string.uuid',
        'flow_invalidation?': 'string.uuid',
        'flow_lockdown?': 'string.uuid',
        'flow_recovery?': 'string.uuid',
        'flow_request?': 'string.uuid',
        'flow_unenrollment?': 'string.uuid',
        'flow_user_settings?': 'string.uuid',
        'flow_user_switch?': 'string.uuid',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'web_certificate?': 'string.uuid',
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
    validator('param', type({ brand_uuid: 'string.uuid' })),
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
    validator('param', type({ brand_uuid: 'string.uuid' })),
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
    validator('param', type({ brand_uuid: 'string.uuid' })),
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
    validator('param', type({ brand_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ brand_uuid: 'string.uuid' })),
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
      type({
        'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_inherited_roles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'members_by_pk?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'members_by_username?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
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
    validator('param', type({ group_uuid: 'string.uuid' })),
    validator(
      'query',
      type({
        'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_inherited_roles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ group_uuid: 'string.uuid' })),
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
    validator('param', type({ group_uuid: 'string.uuid' })),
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
    validator('param', type({ group_uuid: 'string.uuid' })),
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
    validator('param', type({ group_uuid: 'string.uuid' })),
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
    validator('param', type({ group_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ group_uuid: 'string.uuid' })),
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
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'object_type__app_label?': 'string',
        'object_type__model?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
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
    validator('param', type({ attribute_id: 'string.uuid' })),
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
    validator('param', type({ attribute_id: 'string.uuid' })),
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
    validator('param', type({ attribute_id: 'string.uuid' })),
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
    validator('param', type({ attribute_id: 'string.uuid' })),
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
      type({
        'description?': 'string',
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expiring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'identifier?': 'string',
        'intent?': IntentEnumSchema,
        'managed?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'user__username?': 'string',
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
    validator('param', type({ identifier: 'string' })),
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
    validator('param', type({ identifier: 'string' })),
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
    validator('param', type({ identifier: 'string' })),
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
    validator('param', type({ identifier: 'string' })),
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
    validator('param', type({ identifier: 'string' })),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ identifier: 'string' })),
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
    validator('param', type({ identifier: 'string' })),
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
      type({
        'application?': 'string.uuid',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'date_joined?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_joined__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_joined__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': 'string',
        'groups_by_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'groups_by_pk?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_login?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'last_login__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'path_startswith?': 'string',
        'roles_by_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'roles_by_pk?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'search?': 'string',
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserTypeEnumSchema).array(),
        ),
        'username?': 'string',
        'uuid?': 'string.uuid',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'date_joined?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_joined__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_joined__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': 'string',
        'groups_by_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'groups_by_pk?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_login?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'last_login__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'path?': 'string',
        'path_startswith?': 'string',
        'roles_by_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'roles_by_pk?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'search?': 'string',
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserTypeEnumSchema).array(),
        ),
        'username?': 'string',
        'uuid?': 'string.uuid',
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
    validator('query', type({ 'search?': 'string' })),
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
    validator('query', type({ 'next?': 'string' })),
    validator('json', UserSwitchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
