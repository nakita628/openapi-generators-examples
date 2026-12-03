import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        app: Type.Optional(Type.String({ format: 'uuid' })),
        for_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pbm_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/application_entitlements/',
    tbValidator('json', ApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/application_entitlements/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/application_entitlements/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/application_entitlements/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedApplicationEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/used_by/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/requestable/',
    tbValidator(
      'query',
      Type.Object({
        app: Type.Optional(Type.String({ format: 'uuid' })),
        for_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pbm_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/',
    tbValidator(
      'query',
      Type.Object({
        group: Type.Optional(Type.String()),
        meta_description: Type.Optional(Type.String()),
        meta_launch_url: Type.Optional(Type.String()),
        meta_publisher: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/core/applications/', tbValidator('json', ApplicationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/applications/:slug/',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/applications/:slug/',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    tbValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/applications/:slug/',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/applications/:slug/',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    tbValidator('json', PatchedApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/:slug/check_access/',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        for_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/:slug/used_by/',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/@accessible/',
    tbValidator(
      'query',
      Type.Object({
        for_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        group: Type.Optional(Type.String()),
        meta_description: Type.Optional(Type.String()),
        meta_launch_url: Type.Optional(Type.String()),
        meta_publisher: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        only_with_launch_url: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/requestable/',
    tbValidator(
      'query',
      Type.Object({
        group: Type.Optional(Type.String()),
        meta_description: Type.Optional(Type.String()),
        meta_launch_url: Type.Optional(Type.String()),
        meta_publisher: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/',
    tbValidator(
      'query',
      Type.Object({
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        session__last_ip: Type.Optional(Type.String()),
        session__last_user_agent: Type.Optional(Type.String()),
        user__username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/authenticated_sessions/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/:uuid/used_by/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/authenticated_sessions/bulk_delete/',
    tbValidator(
      'query',
      Type.Object({
        user_pks: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/',
    tbValidator(
      'query',
      Type.Object({
        brand_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        branding_default_flow_background: Type.Optional(Type.String()),
        branding_favicon: Type.Optional(Type.String()),
        branding_logo: Type.Optional(Type.String()),
        branding_title: Type.Optional(Type.String()),
        client_certificates: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        default: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        domain: Type.Optional(Type.String()),
        flow_authentication: Type.Optional(Type.String({ format: 'uuid' })),
        flow_device_code: Type.Optional(Type.String({ format: 'uuid' })),
        flow_invalidation: Type.Optional(Type.String({ format: 'uuid' })),
        flow_lockdown: Type.Optional(Type.String({ format: 'uuid' })),
        flow_recovery: Type.Optional(Type.String({ format: 'uuid' })),
        flow_request: Type.Optional(Type.String({ format: 'uuid' })),
        flow_unenrollment: Type.Optional(Type.String({ format: 'uuid' })),
        flow_user_settings: Type.Optional(Type.String({ format: 'uuid' })),
        flow_user_switch: Type.Optional(Type.String({ format: 'uuid' })),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        web_certificate: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/core/brands/', tbValidator('json', BrandRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/brands/:brand_uuid/',
    tbValidator('param', Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/brands/:brand_uuid/',
    tbValidator('param', Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BrandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/brands/:brand_uuid/',
    tbValidator('param', Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/brands/:brand_uuid/',
    tbValidator('param', Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedBrandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/:brand_uuid/used_by/',
    tbValidator('param', Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/core/brands/current/', (c) => { throw new Error('Not implemented') })
  .get(
    '/core/groups/',
    tbValidator(
      'query',
      Type.Object({
        include_children: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_inherited_roles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_parents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_users: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_superuser: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        members_by_pk: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        members_by_username: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/core/groups/', tbValidator('json', GroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/groups/:group_uuid/',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        include_children: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_inherited_roles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_parents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_users: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/groups/:group_uuid/',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/groups/:group_uuid/',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/groups/:group_uuid/',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/:group_uuid/add_user/',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/:group_uuid/remove_user/',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/groups/:group_uuid/used_by/',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/object_attributes/',
    tbValidator(
      'query',
      Type.Object({
        enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        object_type__app_label: Type.Optional(Type.String()),
        object_type__model: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/core/object_attributes/', tbValidator('json', ObjectAttributeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/object_attributes/:attribute_id/',
    tbValidator('param', Type.Object({ attribute_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/object_attributes/:attribute_id/',
    tbValidator('param', Type.Object({ attribute_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ObjectAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/object_attributes/:attribute_id/',
    tbValidator('param', Type.Object({ attribute_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/object_attributes/:attribute_id/',
    tbValidator('param', Type.Object({ attribute_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedObjectAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/',
    tbValidator(
      'query',
      Type.Object({
        description: Type.Optional(Type.String()),
        expires: Type.Optional(Type.String({ format: 'date-time' })),
        expiring: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        identifier: Type.Optional(Type.String()),
        intent: Type.Optional(IntentEnumSchema),
        managed: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        user__username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/core/tokens/', tbValidator('json', TokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/tokens/:identifier/',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/tokens/:identifier/',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    tbValidator('json', TokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/tokens/:identifier/',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/tokens/:identifier/',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    tbValidator('json', PatchedTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/tokens/:identifier/set_key/',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    tbValidator('json', TokenSetKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/used_by/',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/view_key/',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/transactional/applications/',
    tbValidator('json', TransactionApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/user_consent/',
    tbValidator(
      'query',
      Type.Object({
        application: Type.Optional(Type.String({ format: 'uuid' })),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/user_consent/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/user_consent/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/user_consent/:id/used_by/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/',
    tbValidator(
      'query',
      Type.Object({
        date_joined: Type.Optional(Type.String({ format: 'date-time' })),
        date_joined__gt: Type.Optional(Type.String({ format: 'date-time' })),
        date_joined__lt: Type.Optional(Type.String({ format: 'date-time' })),
        email: Type.Optional(Type.String()),
        groups_by_name: Type.Optional(Type.Array(Type.String())),
        groups_by_pk: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        include_groups: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_roles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_superuser: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_login: Type.Optional(Type.String({ format: 'date-time' })),
        last_login__gt: Type.Optional(Type.String({ format: 'date-time' })),
        last_login__isnull: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_login__lt: Type.Optional(Type.String({ format: 'date-time' })),
        last_updated: Type.Optional(Type.String({ format: 'date-time' })),
        last_updated__gt: Type.Optional(Type.String({ format: 'date-time' })),
        last_updated__lt: Type.Optional(Type.String({ format: 'date-time' })),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        path: Type.Optional(Type.String()),
        path_startswith: Type.Optional(Type.String()),
        roles_by_name: Type.Optional(Type.Array(Type.String())),
        roles_by_pk: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        search: Type.Optional(Type.String()),
        type: Type.Optional(Type.Array(UserTypeEnumSchema)),
        username: Type.Optional(Type.String()),
        uuid: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/core/users/', tbValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/core/users/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/users/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/users/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/users/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PatchedUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/impersonate/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ImpersonationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/recovery/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserRecoveryLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/recovery_email/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserRecoveryEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/set_password/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserPasswordSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/set_password_hash/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UserPasswordHashSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/:id/used_by/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/account_lockdown/',
    tbValidator('json', UserAccountLockdownRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/export/',
    tbValidator(
      'query',
      Type.Object({
        date_joined: Type.Optional(Type.String({ format: 'date-time' })),
        date_joined__gt: Type.Optional(Type.String({ format: 'date-time' })),
        date_joined__lt: Type.Optional(Type.String({ format: 'date-time' })),
        email: Type.Optional(Type.String()),
        groups_by_name: Type.Optional(Type.Array(Type.String())),
        groups_by_pk: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        is_active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_superuser: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_login: Type.Optional(Type.String({ format: 'date-time' })),
        last_login__gt: Type.Optional(Type.String({ format: 'date-time' })),
        last_login__isnull: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_login__lt: Type.Optional(Type.String({ format: 'date-time' })),
        last_updated: Type.Optional(Type.String({ format: 'date-time' })),
        last_updated__gt: Type.Optional(Type.String({ format: 'date-time' })),
        last_updated__lt: Type.Optional(Type.String({ format: 'date-time' })),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        path_startswith: Type.Optional(Type.String()),
        roles_by_name: Type.Optional(Type.Array(Type.String())),
        roles_by_pk: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        search: Type.Optional(Type.String()),
        type: Type.Optional(Type.Array(UserTypeEnumSchema)),
        username: Type.Optional(Type.String()),
        uuid: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/core/users/impersonate_end/', (c) => { throw new Error('Not implemented') })
  .get('/core/users/me/', (c) => { throw new Error('Not implemented') })
  .get(
    '/core/users/paths/',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/service_account/',
    tbValidator('json', UserServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/switch/',
    tbValidator('query', Type.Object({ next: Type.Optional(Type.String()) })),
    tbValidator('json', UserSwitchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
