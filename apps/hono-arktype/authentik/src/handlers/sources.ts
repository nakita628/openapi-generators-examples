import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BindingTypeEnumSchema,
  DigestAlgorithmEnumSchema,
  GroupKerberosSourceConnectionRequestSchema,
  GroupLDAPSourceConnectionRequestSchema,
  GroupMatchingModeEnumSchema,
  GroupOAuthSourceConnectionRequestSchema,
  GroupPlexSourceConnectionRequestSchema,
  GroupSAMLSourceConnectionRequestSchema,
  GroupSourceConnectionRequestSchema,
  GroupTelegramSourceConnectionRequestSchema,
  KadminTypeEnumSchema,
  KerberosSourceRequestSchema,
  LDAPSourceRequestSchema,
  OAuthSourceRequestSchema,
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
  PlexSourceRequestSchema,
  PlexTokenRedeemRequestSchema,
  PolicyEngineModeSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLSourceRequestSchema,
  SCIMSourceGroupRequestSchema,
  SCIMSourceRequestSchema,
  SCIMSourceUserRequestSchema,
  ServiceBindMethodEnumSchema,
  SignatureAlgorithmEnumSchema,
  TelegramAuthRequestSchema,
  TelegramSourceRequestSchema,
  UserKerberosSourceConnectionRequestSchema,
  UserLDAPSourceConnectionRequestSchema,
  UserMatchingModeEnumSchema,
  UserOAuthSourceConnectionRequestSchema,
  UserPlexSourceConnectionRequestSchema,
  UserSAMLSourceConnectionRequestSchema,
  UserSourceConnectionRequestSchema,
  UserTelegramSourceConnectionRequestSchema,
} from '../components'

export const sourcesHandler = new Hono()
  .get(
    '/sources/all/',
    sValidator(
      'query',
      type({
        'managed?': 'string',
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
        'slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/all/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/all/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/all/:slug/used_by/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sources/all/types/', (c) => { throw new Error('Not implemented') })
  .get('/sources/all/user_settings/', (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/group_connections/all/',
    sValidator(
      'query',
      type({
        'group?': 'string.uuid',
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
        'source__slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/all/:id/',
    sValidator(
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
    '/sources/group_connections/all/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/all/:id/',
    sValidator(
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
    '/sources/group_connections/all/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedGroupSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/all/:id/used_by/',
    sValidator(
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
    '/sources/group_connections/kerberos/',
    sValidator(
      'query',
      type({
        'group?': 'string.uuid',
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
        'source__slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/kerberos/',
    sValidator('json', GroupKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/kerberos/:id/',
    sValidator(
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
    '/sources/group_connections/kerberos/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/kerberos/:id/',
    sValidator(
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
    '/sources/group_connections/kerberos/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedGroupKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/kerberos/:id/used_by/',
    sValidator(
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
    '/sources/group_connections/ldap/',
    sValidator(
      'query',
      type({
        'group?': 'string.uuid',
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
        'source__slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/ldap/',
    sValidator('json', GroupLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/ldap/:id/',
    sValidator(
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
    '/sources/group_connections/ldap/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/ldap/:id/',
    sValidator(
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
    '/sources/group_connections/ldap/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedGroupLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/ldap/:id/used_by/',
    sValidator(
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
    '/sources/group_connections/oauth/',
    sValidator(
      'query',
      type({
        'group?': 'string.uuid',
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
        'source__slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/oauth/',
    sValidator('json', GroupOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/oauth/:id/',
    sValidator(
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
    '/sources/group_connections/oauth/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/oauth/:id/',
    sValidator(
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
    '/sources/group_connections/oauth/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedGroupOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/oauth/:id/used_by/',
    sValidator(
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
    '/sources/group_connections/plex/',
    sValidator(
      'query',
      type({
        'group?': 'string.uuid',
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
        'source__slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/plex/',
    sValidator('json', GroupPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/plex/:id/',
    sValidator(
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
    '/sources/group_connections/plex/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/plex/:id/',
    sValidator(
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
    '/sources/group_connections/plex/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedGroupPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/plex/:id/used_by/',
    sValidator(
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
    '/sources/group_connections/saml/',
    sValidator(
      'query',
      type({
        'group?': 'string.uuid',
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
        'source__slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/saml/',
    sValidator('json', GroupSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/saml/:id/',
    sValidator(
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
    '/sources/group_connections/saml/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/saml/:id/',
    sValidator(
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
    '/sources/group_connections/saml/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedGroupSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/saml/:id/used_by/',
    sValidator(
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
    '/sources/group_connections/telegram/',
    sValidator(
      'query',
      type({
        'group?': 'string.uuid',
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
        'source__slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/group_connections/telegram/',
    sValidator('json', GroupTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/telegram/:id/',
    sValidator(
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
    '/sources/group_connections/telegram/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/telegram/:id/',
    sValidator(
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
    '/sources/group_connections/telegram/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedGroupTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/telegram/:id/used_by/',
    sValidator(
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
    '/sources/kerberos/',
    sValidator(
      'query',
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type\n\n'),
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
        'password_login_update_internal_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pbm_uuid?': 'string.uuid',
        'realm?': 'string',
        'search?': 'string',
        'slug?': 'string',
        'spnego_server_name?': 'string',
        'sync_principal?': 'string',
        'sync_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync_users_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/kerberos/', sValidator('json', KerberosSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/kerberos/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/kerberos/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', KerberosSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/kerberos/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/kerberos/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', PatchedKerberosSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/kerberos/:slug/sync/status/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/kerberos/:slug/used_by/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/',
    sValidator(
      'query',
      type({
        'additional_group_dn?': 'string',
        'additional_user_dn?': 'string',
        'base_dn?': 'string',
        'bind_cn?': 'string',
        'client_certificate?': 'string.uuid',
        'delete_not_found_objects?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'group_membership_field?': 'string',
        'group_object_filter?': 'string',
        'group_property_mappings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'lookup_groups_from_user?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name?': 'string',
        'object_uniqueness_field?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_login_update_internal_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pbm_uuid?': 'string.uuid',
        'peer_certificate?': 'string.uuid',
        'search?': 'string',
        'server_uri?': 'string',
        'service_bind_method?': ServiceBindMethodEnumSchema.describe(
          'Authentication method used for LDAP synchronization and writeback.\n\n',
        ),
        'slug?': 'string',
        'sni?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start_tls?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync_group_hierarchy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sync_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync_parent_group?': 'string.uuid',
        'sync_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync_users_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'user_membership_attribute?': 'string',
        'user_object_filter?': 'string',
        'user_property_mappings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/ldap/', sValidator('json', LDAPSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/ldap/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/ldap/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', LDAPSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/ldap/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/ldap/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', PatchedLDAPSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/debug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/sync/status/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/used_by/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/',
    sValidator(
      'query',
      type({
        'access_token_url?': 'string',
        'additional_scopes?': 'string',
        'authentication_flow?': 'string.uuid',
        'authorization_url?': 'string',
        'consumer_key?': 'string',
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enrollment_flow?': 'string.uuid',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
        ),
        'has_jwks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'pbm_uuid?': 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'profile_url?': 'string',
        'provider_type?': 'string',
        'request_token_url?': 'string',
        'search?': 'string',
        'slug?': 'string',
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/oauth/', sValidator('json', OAuthSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/oauth/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/oauth/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', OAuthSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/oauth/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/oauth/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', PatchedOAuthSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/:slug/used_by/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sources/oauth/source_types/', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/plex/',
    sValidator(
      'query',
      type({
        'allow_friends?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'authentication_flow?': 'string.uuid',
        'client_id?': 'string',
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enrollment_flow?': 'string.uuid',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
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
        'pbm_uuid?': 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'search?': 'string',
        'slug?': 'string',
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/plex/', sValidator('json', PlexSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/plex/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/plex/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', PlexSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/plex/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/plex/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', PatchedPlexSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/plex/:slug/used_by/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/plex/redeem_token/',
    sValidator('query', type({ 'slug?': 'string' })),
    sValidator('json', PlexTokenRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/plex/redeem_token_authenticated/',
    sValidator('query', type({ 'slug?': 'string' })),
    sValidator('json', PlexTokenRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/',
    sValidator(
      'query',
      type({
        'allow_idp_initiated?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'authentication_flow?': 'string.uuid',
        'binding_type?': BindingTypeEnumSchema,
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enrollment_flow?': 'string.uuid',
        'force_authn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'issuer_override?': 'string',
        'managed?': 'string',
        'name?': 'string',
        'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
        ),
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
        'policy_engine_mode?': PolicyEngineModeSchema,
        'pre_authentication_flow?': 'string.uuid',
        'search?': 'string',
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signed_assertion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'signed_response?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'signing_kp?': 'string.uuid',
        'slo_url?': 'string',
        'slug?': 'string',
        'sso_url?': 'string',
        'temporary_user_delete_after?': 'string',
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
        'verification_kp?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/saml/', sValidator('json', SAMLSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/saml/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/saml/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', SAMLSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/saml/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/saml/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', PatchedSAMLSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/:slug/metadata/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/:slug/used_by/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim/',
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
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
        'slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/scim/', sValidator('json', SCIMSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/scim/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/scim/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', SCIMSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/scim/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/scim/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', PatchedSCIMSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim/:slug/used_by/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_groups/',
    sValidator(
      'query',
      type({
        'group__group_uuid?': 'string.uuid',
        'group__name?': 'string',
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
        'source__slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/scim_groups/', sValidator('json', SCIMSourceGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/sources/scim_groups/:id/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sources/scim_groups/:id/',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SCIMSourceGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sources/scim_groups/:id/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sources/scim_groups/:id/',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchedSCIMSourceGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sources/scim_groups/:id/used_by/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/scim_users/',
    sValidator(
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
        'source__slug?': 'string',
        'user__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'user__username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/scim_users/', sValidator('json', SCIMSourceUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/sources/scim_users/:id/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sources/scim_users/:id/',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SCIMSourceUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sources/scim_users/:id/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sources/scim_users/:id/',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchedSCIMSourceUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sources/scim_users/:id/used_by/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/telegram/',
    sValidator(
      'query',
      type({
        'authentication_flow?': 'string.uuid',
        'bot_username?': 'string',
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enrollment_flow?': 'string.uuid',
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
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
        'pbm_uuid?': 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'request_message_access?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
        'slug?': 'string',
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/telegram/', sValidator('json', TelegramSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/telegram/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/telegram/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', TelegramSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/telegram/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/telegram/:slug/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', PatchedTelegramSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/telegram/:slug/connect_user/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    sValidator('json', TelegramAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/telegram/:slug/used_by/',
    sValidator(
      'param',
      type({ slug: type('string').describe('Internal source name, used in URLs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/all/',
    sValidator(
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
        'source__slug?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/all/:id/',
    sValidator(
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
    '/sources/user_connections/all/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UserSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/all/:id/',
    sValidator(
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
    '/sources/user_connections/all/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedUserSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/all/:id/used_by/',
    sValidator(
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
    '/sources/user_connections/kerberos/',
    sValidator(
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
        'source__slug?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/user_connections/kerberos/',
    sValidator('json', UserKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/kerberos/:id/',
    sValidator(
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
    '/sources/user_connections/kerberos/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UserKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/kerberos/:id/',
    sValidator(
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
    '/sources/user_connections/kerberos/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedUserKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/kerberos/:id/used_by/',
    sValidator(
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
    '/sources/user_connections/ldap/',
    sValidator(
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
        'source__slug?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/user_connections/ldap/',
    sValidator('json', UserLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/ldap/:id/',
    sValidator(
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
    '/sources/user_connections/ldap/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UserLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/ldap/:id/',
    sValidator(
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
    '/sources/user_connections/ldap/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedUserLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/ldap/:id/used_by/',
    sValidator(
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
    '/sources/user_connections/oauth/',
    sValidator(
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
        'source__slug?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/user_connections/oauth/',
    sValidator('json', UserOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/oauth/:id/',
    sValidator(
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
    '/sources/user_connections/oauth/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UserOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/oauth/:id/',
    sValidator(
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
    '/sources/user_connections/oauth/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedUserOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/oauth/:id/used_by/',
    sValidator(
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
    '/sources/user_connections/plex/',
    sValidator(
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
        'source__slug?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/user_connections/plex/',
    sValidator('json', UserPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/plex/:id/',
    sValidator(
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
    '/sources/user_connections/plex/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UserPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/plex/:id/',
    sValidator(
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
    '/sources/user_connections/plex/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedUserPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/plex/:id/used_by/',
    sValidator(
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
    '/sources/user_connections/saml/',
    sValidator(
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
        'source__slug?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/user_connections/saml/',
    sValidator('json', UserSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/saml/:id/',
    sValidator(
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
    '/sources/user_connections/saml/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UserSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/saml/:id/',
    sValidator(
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
    '/sources/user_connections/saml/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedUserSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/saml/:id/used_by/',
    sValidator(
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
    '/sources/user_connections/telegram/',
    sValidator(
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
        'source__slug?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/user_connections/telegram/',
    sValidator('json', UserTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/telegram/:id/',
    sValidator(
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
    '/sources/user_connections/telegram/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UserTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/telegram/:id/',
    sValidator(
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
    '/sources/user_connections/telegram/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedUserTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/telegram/:id/used_by/',
    sValidator(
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
