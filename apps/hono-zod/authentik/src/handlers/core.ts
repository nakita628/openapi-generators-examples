import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApplicationEntitlementRequestSchema,
  ApplicationRequestSchema,
  BrandRequestSchema,
  GroupRequestSchema,
  ImpersonationRequestSchema,
  IntentEnumSchema,
  ObjectAttributeRequestSchema,
  PatchedApplicationEntitlementRequestSchema,
  PatchedApplicationRequestSchema,
  PatchedBrandRequestSchema,
  PatchedGroupRequestSchema,
  PatchedObjectAttributeRequestSchema,
  PatchedTokenRequestSchema,
  PatchedUserRequestSchema,
  TokenRequestSchema,
  TokenSetKeyRequestSchema,
  TransactionApplicationRequestSchema,
  UserAccountLockdownRequestSchema,
  UserAccountRequestSchema,
  UserPasswordHashSetRequestSchema,
  UserPasswordSetRequestSchema,
  UserRecoveryEmailRequestSchema,
  UserRecoveryLinkRequestSchema,
  UserRequestSchema,
  UserServiceAccountRequestSchema,
  UserSwitchRequestSchema,
  UserTypeEnumSchema,
} from '../components'

export const coreHandler = new Hono()
  .get(
    '/core/application_entitlements/',
    sValidator(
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
    sValidator('json', ApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/application_entitlements/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    sValidator('json', ApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/application_entitlements/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/application_entitlements/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    sValidator('json', PatchedApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/used_by/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/requestable/',
    sValidator(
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
    sValidator(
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
  .post('/core/applications/', sValidator('json', ApplicationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/applications/:slug/',
    sValidator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/applications/:slug/',
    sValidator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/applications/:slug/',
    sValidator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/applications/:slug/',
    sValidator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    sValidator('json', PatchedApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/:slug/check_access/',
    sValidator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/@accessible/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/authenticated_sessions/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/authenticated_sessions/bulk_delete/',
    sValidator(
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
    sValidator(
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
  .post('/core/brands/', sValidator('json', BrandRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/brands/:brand_uuid/',
    sValidator('param', z.object({ brand_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/brands/:brand_uuid/',
    sValidator('param', z.object({ brand_uuid: z.uuid() })),
    sValidator('json', BrandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/brands/:brand_uuid/',
    sValidator('param', z.object({ brand_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/brands/:brand_uuid/',
    sValidator('param', z.object({ brand_uuid: z.uuid() })),
    sValidator('json', PatchedBrandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/:brand_uuid/used_by/',
    sValidator('param', z.object({ brand_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/core/brands/current/', (c) => { throw new Error('Not implemented') })
  .get(
    '/core/groups/',
    sValidator(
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
  .post('/core/groups/', sValidator('json', GroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/groups/:group_uuid/',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/groups/:group_uuid/',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/groups/:group_uuid/',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    sValidator('json', PatchedGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/:group_uuid/add_user/',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    sValidator('json', UserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/:group_uuid/remove_user/',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    sValidator('json', UserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/groups/:group_uuid/used_by/',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/object_attributes/',
    sValidator(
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
  .post('/core/object_attributes/', sValidator('json', ObjectAttributeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/object_attributes/:attribute_id/',
    sValidator('param', z.object({ attribute_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/object_attributes/:attribute_id/',
    sValidator('param', z.object({ attribute_id: z.uuid() })),
    sValidator('json', ObjectAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/object_attributes/:attribute_id/',
    sValidator('param', z.object({ attribute_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/object_attributes/:attribute_id/',
    sValidator('param', z.object({ attribute_id: z.uuid() })),
    sValidator('json', PatchedObjectAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/',
    sValidator(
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
  .post('/core/tokens/', sValidator('json', TokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/tokens/:identifier/',
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/tokens/:identifier/',
    sValidator('param', z.object({ identifier: z.string() })),
    sValidator('json', TokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/tokens/:identifier/',
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/tokens/:identifier/',
    sValidator('param', z.object({ identifier: z.string() })),
    sValidator('json', PatchedTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/tokens/:identifier/set_key/',
    sValidator('param', z.object({ identifier: z.string() })),
    sValidator('json', TokenSetKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/used_by/',
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/view_key/',
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/transactional/applications/',
    sValidator('json', TransactionApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/user_consent/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .post('/core/users/', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/users/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/users/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/impersonate/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ImpersonationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/recovery/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', UserRecoveryLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/recovery_email/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', UserRecoveryEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/set_password/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', UserPasswordSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/set_password_hash/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', UserPasswordHashSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/:id/used_by/',
    sValidator(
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
    sValidator('json', UserAccountLockdownRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/export/',
    sValidator(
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
  .get('/core/users/impersonate_end/', (c) => { throw new Error('Not implemented') })
  .get('/core/users/me/', (c) => { throw new Error('Not implemented') })
  .get(
    '/core/users/paths/',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/service_account/',
    sValidator('json', UserServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/switch/',
    sValidator('query', z.object({ next: z.string().exactOptional() })),
    sValidator('json', UserSwitchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
