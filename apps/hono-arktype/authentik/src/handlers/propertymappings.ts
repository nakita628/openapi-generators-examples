import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/all/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/all/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/all/:pm_uuid/test/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'format_result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', PropertyMappingTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/all/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/propertymappings/all/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/propertymappings/notification/',
    sValidator(
      'query',
      type({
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
    '/propertymappings/notification/',
    sValidator('json', NotificationWebhookMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/notification/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', NotificationWebhookMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/notification/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/notification/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedNotificationWebhookMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/',
    sValidator(
      'query',
      type({
        'expression?': 'string',
        'managed?': type('unknown')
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
        'pm_uuid?': 'string.uuid',
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', GoogleWorkspaceProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedGoogleWorkspaceProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/',
    sValidator(
      'query',
      type({
        'expression?': 'string',
        'managed?': type('unknown')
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
        'pm_uuid?': 'string.uuid',
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', MicrosoftEntraProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedMicrosoftEntraProviderMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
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
    '/propertymappings/provider/rac/',
    sValidator('json', RACPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', RACPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedRACPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', RadiusProviderPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedRadiusProviderPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/',
    sValidator(
      'query',
      type({
        'friendly_name?': 'string',
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'saml_name?': 'string',
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', SAMLPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedSAMLPropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/propertymappings/provider/scim/', sValidator('json', SCIMMappingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', SCIMMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedSCIMMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'scope_name?': 'string',
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', ScopeMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedScopeMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', KerberosSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedKerberosSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', LDAPSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedLDAPSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', OAuthSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedOAuthSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PlexSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedPlexSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', SAMLSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedSAMLSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', SCIMSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedSCIMSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/',
    sValidator(
      'query',
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'search?': 'string',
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
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', TelegramSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    sValidator('json', PatchedTelegramSourcePropertyMappingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/used_by/',
    sValidator('param', type({ pm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
