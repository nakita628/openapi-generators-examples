import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  GoogleWorkspaceProviderMappingRequestSchema,
  KerberosSourcePropertyMappingRequestSchema,
  LDAPSourcePropertyMappingRequestSchema,
  MicrosoftEntraProviderMappingRequestSchema,
  NotificationWebhookMappingRequestSchema,
  OAuthSourcePropertyMappingRequestSchema,
  PatchedGoogleWorkspaceProviderMappingRequestSchema,
  PatchedKerberosSourcePropertyMappingRequestSchema,
  PatchedLDAPSourcePropertyMappingRequestSchema,
  PatchedMicrosoftEntraProviderMappingRequestSchema,
  PatchedNotificationWebhookMappingRequestSchema,
  PatchedOAuthSourcePropertyMappingRequestSchema,
  PatchedPlexSourcePropertyMappingRequestSchema,
  PatchedRACPropertyMappingRequestSchema,
  PatchedRadiusProviderPropertyMappingRequestSchema,
  PatchedSAMLPropertyMappingRequestSchema,
  PatchedSAMLSourcePropertyMappingRequestSchema,
  PatchedSCIMMappingRequestSchema,
  PatchedSCIMSourcePropertyMappingRequestSchema,
  PatchedScopeMappingRequestSchema,
  PatchedTelegramSourcePropertyMappingRequestSchema,
  PlexSourcePropertyMappingRequestSchema,
  PropertyMappingTestRequestSchema,
  RACPropertyMappingRequestSchema,
  RadiusProviderPropertyMappingRequestSchema,
  SAMLPropertyMappingRequestSchema,
  SAMLSourcePropertyMappingRequestSchema,
  SCIMMappingRequestSchema,
  SCIMSourcePropertyMappingRequestSchema,
  ScopeMappingRequestSchema,
  TelegramSourcePropertyMappingRequestSchema,
} from '../components'

export const propertymappingsHandler = new Hono()
  .get(
    '/propertymappings/all/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
  .get(
    '/propertymappings/all/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/all/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/all/:pm_uuid/test/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('query', z.object({ format_result: z.stringbool().exactOptional() })),
    sValidator('json', PropertyMappingTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/all/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/propertymappings/all/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/propertymappings/notification/',
    sValidator(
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
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/notification/',
    sValidator('json', NotificationWebhookMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/notification/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', NotificationWebhookMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/notification/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/notification/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedNotificationWebhookMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/',
    sValidator(
      'query',
      z.object({
        expression: z.string().exactOptional(),
        managed: z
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
        pm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/google_workspace/',
    sValidator('json', GoogleWorkspaceProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', GoogleWorkspaceProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedGoogleWorkspaceProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/',
    sValidator(
      'query',
      z.object({
        expression: z.string().exactOptional(),
        managed: z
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
        pm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/microsoft_entra/',
    sValidator('json', MicrosoftEntraProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', MicrosoftEntraProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedMicrosoftEntraProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/',
    sValidator(
      'query',
      z.object({
        managed: z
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
    '/propertymappings/provider/rac/',
    sValidator('json', RACPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', RACPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedRACPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
    '/propertymappings/provider/radius/',
    sValidator('json', RadiusProviderPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', RadiusProviderPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedRadiusProviderPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/',
    sValidator(
      'query',
      z.object({
        friendly_name: z.string().exactOptional(),
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
        saml_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/saml/',
    sValidator('json', SAMLPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', SAMLPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedSAMLPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
  .post('/propertymappings/provider/scim/', sValidator('json', SCIMMappingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', SCIMMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedSCIMMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
        scope_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/scope/',
    sValidator('json', ScopeMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', ScopeMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedScopeMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
    '/propertymappings/source/kerberos/',
    sValidator('json', KerberosSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', KerberosSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedKerberosSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
    '/propertymappings/source/ldap/',
    sValidator('json', LDAPSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', LDAPSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedLDAPSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
    '/propertymappings/source/oauth/',
    sValidator('json', OAuthSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', OAuthSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedOAuthSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
    '/propertymappings/source/plex/',
    sValidator('json', PlexSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PlexSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedPlexSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
    '/propertymappings/source/saml/',
    sValidator('json', SAMLSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', SAMLSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedSAMLSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
    '/propertymappings/source/scim/',
    sValidator('json', SCIMSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', SCIMSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedSCIMSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/',
    sValidator(
      'query',
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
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
    '/propertymappings/source/telegram/',
    sValidator('json', TelegramSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', TelegramSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    sValidator('json', PatchedTelegramSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/used_by/',
    sValidator('param', z.object({ pm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
