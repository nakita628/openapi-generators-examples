import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplicationEntitlementRequestSchema,
  ApplicationEntitlementSchema,
  ApplicationRequestSchema,
  ApplicationSchema,
  AuthenticatedSessionSchema,
  BrandRequestSchema,
  BrandSchema,
  BulkDeleteSessionResponseSchema,
  CurrentBrandSchema,
  DataExportSchema,
  GroupRequestSchema,
  GroupSchema,
  IntentEnumSchema,
  LinkSchema,
  ObjectAttributeRequestSchema,
  ObjectAttributeSchema,
  ObjectAttributeTypeEnumSchema,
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
  PolicyEngineModeSchema,
  PolicyTestResultSchema,
  SessionUserSchema,
  TokenRequestSchema,
  TokenSchema,
  TokenViewSchema,
  TransactionApplicationRequestSchema,
  TransactionApplicationResponseSchema,
  UsedBySchema,
  UserAccountLockdownRequestSchema,
  UserConsentSchema,
  UserPathSchema,
  UserRequestSchema,
  UserSchema,
  UserServiceAccountRequestSchema,
  UserServiceAccountResponseSchema,
  UserSwitchActionEnumSchema,
  UserSwitchResponseSchema,
  UserTypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const coreRouter = t.router({
  getCoreApplicationEntitlements: t.procedure
    .input(
      type({
        'app?': 'string.uuid',
        'for_user?': 'number.integer',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    )
    .output(PaginatedApplicationEntitlementListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreApplicationEntitlements: t.procedure
    .input(ApplicationEntitlementRequestSchema)
    .output(ApplicationEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .output(ApplicationEntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(
      type({
        pbm_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        app: 'string.uuid',
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(ApplicationEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(
      type({
        pbm_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'app?': 'string.uuid',
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(ApplicationEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsPbmUuidUsedBy: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsRequestable: t.procedure
    .input(
      type({
        'app?': 'string.uuid',
        'for_user?': 'number.integer',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    )
    .output(PaginatedRequestableTargetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplications: t.procedure
    .input(
      type({
        'group?': 'string',
        'meta_description?': 'string',
        'meta_launch_url?': 'string',
        'meta_publisher?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'slug?': 'string',
      }),
    )
    .output(PaginatedApplicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreApplications: t.procedure
    .input(ApplicationRequestSchema)
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal application name, used in URLs.') }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreApplicationsSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal application name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Application's display Name."),
        'provider?': 'number.integer | null',
        'backchannel_providers?': 'number.integer[]',
        'open_in_new_tab?': type('boolean').describe(
          'Open launch URL in a new browser tab or window.',
        ),
        'meta_launch_url?': 'string.url',
        'meta_icon?': 'string',
        'meta_description?': 'string',
        'meta_publisher?': 'string',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'group?': 'string',
        'meta_hide?': type('boolean').describe(
          "Hide this application from the user's My applications page.",
        ),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreApplicationsSlug: t.procedure
    .input(type({ slug: type('string').describe('Internal application name, used in URLs.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreApplicationsSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Internal application name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Application's display Name."),
        'provider?': 'number.integer | null',
        'backchannel_providers?': 'number.integer[]',
        'open_in_new_tab?': type('boolean').describe(
          'Open launch URL in a new browser tab or window.',
        ),
        'meta_launch_url?': 'string.url',
        'meta_icon?': 'string',
        'meta_description?': 'string',
        'meta_publisher?': 'string',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'group?': 'string',
        'meta_hide?': type('boolean').describe(
          "Hide this application from the user's My applications page.",
        ),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlugCheckAccess: t.procedure
    .input(
      type({
        'for_user?': 'number.integer',
        slug: type('string').describe('Internal application name, used in URLs.'),
      }),
    )
    .output(PolicyTestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Internal application name, used in URLs.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsAccessible: t.procedure
    .input(
      type({
        'for_user?': 'number.integer',
        'group?': 'string',
        'meta_description?': 'string',
        'meta_launch_url?': 'string',
        'meta_publisher?': 'string',
        'name?': 'string',
        'only_with_launch_url?': 'boolean',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'slug?': 'string',
      }),
    )
    .output(PaginatedApplicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsRequestable: t.procedure
    .input(
      type({
        'group?': 'string',
        'meta_description?': 'string',
        'meta_launch_url?': 'string',
        'meta_publisher?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'slug?': 'string',
      }),
    )
    .output(PaginatedApplicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessions: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'session__last_ip?': 'string',
        'session__last_user_agent?': 'string',
        'user__username?': 'string',
      }),
    )
    .output(PaginatedAuthenticatedSessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessionsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(AuthenticatedSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreAuthenticatedSessionsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessionsUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreAuthenticatedSessionsBulkDelete: t.procedure
    .input(type({ user_pks: 'number.integer[]' }))
    .output(BulkDeleteSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrands: t.procedure
    .input(
      type({
        'brand_uuid?': 'string.uuid',
        'branding_default_flow_background?': 'string',
        'branding_favicon?': 'string',
        'branding_logo?': 'string',
        'branding_title?': 'string',
        'client_certificates?': 'string.uuid[]',
        'default?': 'boolean',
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
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'web_certificate?': 'string.uuid',
      }),
    )
    .output(PaginatedBrandListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreBrands: t.procedure
    .input(BrandRequestSchema)
    .output(BrandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsBrandUuid: t.procedure
    .input(type({ brand_uuid: 'string.uuid' }))
    .output(BrandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreBrandsBrandUuid: t.procedure
    .input(
      type({
        brand_uuid: 'string.uuid',
        domain: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
          ),
        'default?': 'boolean',
        'branding_title?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_logo?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_favicon?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_custom_css?': 'string',
        'branding_default_flow_background?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_map_tiles?': type('string').describe(
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
        ),
        'flow_authentication?': 'string.uuid | null',
        'flow_user_switch?': 'string.uuid | null',
        'flow_invalidation?': 'string.uuid | null',
        'flow_recovery?': 'string.uuid | null',
        'flow_unenrollment?': 'string.uuid | null',
        'flow_user_settings?': 'string.uuid | null',
        'flow_device_code?': 'string.uuid | null',
        'flow_lockdown?': 'string.uuid | null',
        'flow_request?': 'string.uuid | null',
        'default_application?': type('string.uuid | null').describe(
          'When set, external users will be redirected to this application after authenticating.',
        ),
        'web_certificate?': type('string.uuid | null').describe(
          'Web Certificate used by the authentik Core webserver.',
        ),
        'client_certificates?': type('string.uuid[]').describe(
          'Certificates used for client authentication.',
        ),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(BrandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreBrandsBrandUuid: t.procedure.input(type({ brand_uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCoreBrandsBrandUuid: t.procedure
    .input(
      type({
        brand_uuid: 'string.uuid',
        'domain?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
          ),
        'default?': 'boolean',
        'branding_title?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_logo?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_favicon?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_custom_css?': 'string',
        'branding_default_flow_background?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_map_tiles?': type('string').describe(
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
        ),
        'flow_authentication?': 'string.uuid | null',
        'flow_user_switch?': 'string.uuid | null',
        'flow_invalidation?': 'string.uuid | null',
        'flow_recovery?': 'string.uuid | null',
        'flow_unenrollment?': 'string.uuid | null',
        'flow_user_settings?': 'string.uuid | null',
        'flow_device_code?': 'string.uuid | null',
        'flow_lockdown?': 'string.uuid | null',
        'flow_request?': 'string.uuid | null',
        'default_application?': type('string.uuid | null').describe(
          'When set, external users will be redirected to this application after authenticating.',
        ),
        'web_certificate?': type('string.uuid | null').describe(
          'Web Certificate used by the authentik Core webserver.',
        ),
        'client_certificates?': type('string.uuid[]').describe(
          'Certificates used for client authentication.',
        ),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(BrandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsBrandUuidUsedBy: t.procedure
    .input(type({ brand_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsCurrent: t.procedure.output(CurrentBrandSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreGroups: t.procedure
    .input(
      type({
        'include_children?': 'boolean',
        'include_inherited_roles?': 'boolean',
        'include_parents?': 'boolean',
        'include_users?': 'boolean',
        'is_superuser?': 'boolean',
        'members_by_pk?': 'number.integer[]',
        'members_by_username?': 'string[]',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroups: t.procedure
    .input(GroupRequestSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreGroupsGroupUuid: t.procedure
    .input(
      type({
        group_uuid: 'string.uuid',
        'include_children?': 'boolean',
        'include_inherited_roles?': 'boolean',
        'include_parents?': 'boolean',
        'include_users?': 'boolean',
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreGroupsGroupUuid: t.procedure
    .input(
      type({
        group_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
        'parents?': 'string.uuid[]',
        'users?': 'number.integer[]',
        'attributes?': type({ '[string]': 'unknown' }),
        'roles?': 'string.uuid[]',
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreGroupsGroupUuid: t.procedure.input(type({ group_uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCoreGroupsGroupUuid: t.procedure
    .input(
      type({
        group_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
        'parents?': 'string.uuid[]',
        'users?': 'number.integer[]',
        'attributes?': type({ '[string]': 'unknown' }),
        'roles?': 'string.uuid[]',
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroupsGroupUuidAddUser: t.procedure
    .input(type({ group_uuid: 'string.uuid', pk: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroupsGroupUuidRemoveUser: t.procedure
    .input(type({ group_uuid: 'string.uuid', pk: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreGroupsGroupUuidUsedBy: t.procedure
    .input(type({ group_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreObjectAttributes: t.procedure
    .input(
      type({
        'enabled?': 'boolean',
        'object_type__app_label?': 'string',
        'object_type__model?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedObjectAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreObjectAttributes: t.procedure
    .input(ObjectAttributeRequestSchema)
    .output(ObjectAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreObjectAttributesAttributeId: t.procedure
    .input(type({ attribute_id: 'string.uuid' }))
    .output(ObjectAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreObjectAttributesAttributeId: t.procedure
    .input(
      type({
        attribute_id: 'string.uuid',
        object_type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': 'boolean',
        key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        label: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'regex?': 'string',
        type: ObjectAttributeTypeEnumSchema,
        'group?': 'string',
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'is_unique?': 'boolean',
        'is_required?': 'boolean',
      }),
    )
    .output(ObjectAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreObjectAttributesAttributeId: t.procedure
    .input(type({ attribute_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreObjectAttributesAttributeId: t.procedure
    .input(
      type({
        attribute_id: 'string.uuid',
        'object_type?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': 'boolean',
        'key?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'regex?': 'string',
        'type?': ObjectAttributeTypeEnumSchema,
        'group?': 'string',
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'is_unique?': 'boolean',
        'is_required?': 'boolean',
      }),
    )
    .output(ObjectAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokens: t.procedure
    .input(
      type({
        'description?': 'string',
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expiring?': 'boolean',
        'identifier?': 'string',
        'intent?': IntentEnumSchema,
        'managed?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'user__username?': 'string',
      }),
    )
    .output(PaginatedTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreTokens: t.procedure
    .input(TokenRequestSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifier: t.procedure
    .input(type({ identifier: 'string' }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreTokensIdentifier: t.procedure
    .input(
      type({
        identifier: 'string',
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'intent?': IntentEnumSchema,
        'user?': 'number.integer',
        'description?': 'string',
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'expiring?': 'boolean',
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreTokensIdentifier: t.procedure.input(type({ identifier: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCoreTokensIdentifier: t.procedure
    .input(
      type({
        identifier: 'string',
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'intent?': IntentEnumSchema,
        'user?': 'number.integer',
        'description?': 'string',
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'expiring?': 'boolean',
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreTokensIdentifierSetKey: t.procedure
    .input(
      type({
        identifier: 'string',
        key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifierUsedBy: t.procedure
    .input(type({ identifier: 'string' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifierViewKey: t.procedure
    .input(type({ identifier: 'string' }))
    .output(TokenViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreTransactionalApplications: t.procedure
    .input(TransactionApplicationRequestSchema)
    .output(TransactionApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUserConsent: t.procedure
    .input(
      type({
        'application?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedUserConsentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUserConsentId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserConsentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreUserConsentId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreUserConsentIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsers: t.procedure
    .input(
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
        'groups_by_name?': 'string[]',
        'groups_by_pk?': 'string.uuid[]',
        'include_groups?': 'boolean',
        'include_roles?': 'boolean',
        'is_active?': 'boolean',
        'is_superuser?': 'boolean',
        'last_login?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__isnull?': 'boolean',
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
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'path?': 'string',
        'path_startswith?': 'string',
        'roles_by_name?': 'string[]',
        'roles_by_pk?': 'string.uuid[]',
        'search?': 'string',
        'type?': type(UserTypeEnumSchema).array(),
        'username?': 'string',
        'uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsers: t.procedure
    .input(UserRequestSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        name: type('string').describe("User's display name."),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'last_login?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'groups?': 'string.uuid[]',
        'roles?': 'string.uuid[]',
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
        'path?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': UserTypeEnumSchema,
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreUsersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCoreUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'name?': type('string').describe("User's display name."),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'last_login?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'groups?': 'string.uuid[]',
        'roles?': 'string.uuid[]',
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
        'path?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': UserTypeEnumSchema,
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdImpersonate: t.procedure
    .input(
      type({
        id: 'number.integer',
        reason: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdRecovery: t.procedure
    .input(
      type({
        id: 'number.integer',
        'token_duration?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdRecoveryEmail: t.procedure
    .input(
      type({
        id: 'number.integer',
        'token_duration?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        email_stage: 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdSetPassword: t.procedure
    .input(
      type({
        id: 'number.integer',
        password: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdSetPasswordHash: t.procedure
    .input(
      type({
        id: 'number.integer',
        password: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'override?': type('boolean').describe(
          "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersAccountLockdown: t.procedure
    .input(UserAccountLockdownRequestSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersExport: t.procedure
    .input(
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
        'groups_by_name?': 'string[]',
        'groups_by_pk?': 'string.uuid[]',
        'is_active?': 'boolean',
        'is_superuser?': 'boolean',
        'last_login?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__isnull?': 'boolean',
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
        'roles_by_name?': 'string[]',
        'roles_by_pk?': 'string.uuid[]',
        'search?': 'string',
        'type?': type(UserTypeEnumSchema).array(),
        'username?': 'string',
        'uuid?': 'string.uuid',
      }),
    )
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersImpersonateEnd: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreUsersMe: t.procedure.output(SessionUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreUsersPaths: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(UserPathSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersServiceAccount: t.procedure
    .input(UserServiceAccountRequestSchema)
    .output(UserServiceAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersSwitch: t.procedure
    .input(
      type({
        'next?': 'string',
        'action?': UserSwitchActionEnumSchema,
        'user_pk?': 'number.integer',
      }),
    )
    .output(UserSwitchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
