import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          managed: v.string(),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
          slug: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/all/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/all/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/all/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sources/all/types/', (c) => { throw new Error('Not implemented') })
  .get('/sources/all/user_settings/', (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/group_connections/all/',
    sValidator(
      'query',
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/all/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/group_connections/all/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', GroupSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/all/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/group_connections/all/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedGroupSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/all/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/kerberos/',
    sValidator(
      'query',
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/group_connections/kerberos/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', GroupKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/kerberos/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/group_connections/kerberos/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedGroupKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/kerberos/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/ldap/',
    sValidator(
      'query',
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/group_connections/ldap/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', GroupLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/ldap/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/group_connections/ldap/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedGroupLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/ldap/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/oauth/',
    sValidator(
      'query',
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/group_connections/oauth/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', GroupOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/oauth/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/group_connections/oauth/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedGroupOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/oauth/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/plex/',
    sValidator(
      'query',
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/group_connections/plex/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', GroupPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/plex/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/group_connections/plex/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedGroupPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/plex/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/saml/',
    sValidator(
      'query',
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/group_connections/saml/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', GroupSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/saml/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/group_connections/saml/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedGroupSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/saml/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/telegram/',
    sValidator(
      'query',
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/group_connections/telegram/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', GroupTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/group_connections/telegram/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/group_connections/telegram/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedGroupTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/group_connections/telegram/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/kerberos/',
    sValidator(
      'query',
      v.partial(
        v.object({
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          kadmin_type: v.pipe(KadminTypeEnumSchema, v.description('KAdmin server type\n\n')),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          password_login_update_internal_password: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          realm: v.string(),
          search: v.string(),
          slug: v.string(),
          spnego_server_name: v.string(),
          sync_principal: v.string(),
          sync_users: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sync_users_password: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/kerberos/', sValidator('json', KerberosSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/kerberos/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/kerberos/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', KerberosSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/kerberos/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/kerberos/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', PatchedKerberosSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/kerberos/:slug/sync/status/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/kerberos/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/',
    sValidator(
      'query',
      v.partial(
        v.object({
          additional_group_dn: v.string(),
          additional_user_dn: v.string(),
          base_dn: v.string(),
          bind_cn: v.string(),
          client_certificate: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          delete_not_found_objects: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          group_membership_field: v.string(),
          group_object_filter: v.string(),
          group_property_mappings: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          lookup_groups_from_user: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          name: v.string(),
          object_uniqueness_field: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          password_login_update_internal_password: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          peer_certificate: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
          server_uri: v.string(),
          service_bind_method: v.pipe(
            ServiceBindMethodEnumSchema,
            v.description('Authentication method used for LDAP synchronization and writeback.\n\n'),
          ),
          slug: v.string(),
          sni: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          start_tls: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sync_group_hierarchy: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sync_groups: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sync_parent_group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          sync_users: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sync_users_password: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          user_membership_attribute: v.string(),
          user_object_filter: v.string(),
          user_property_mappings: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/ldap/', sValidator('json', LDAPSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/ldap/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/ldap/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', LDAPSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/ldap/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/ldap/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', PatchedLDAPSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/debug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/sync/status/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/ldap/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/',
    sValidator(
      'query',
      v.partial(
        v.object({
          access_token_url: v.string(),
          additional_scopes: v.string(),
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          authorization_url: v.string(),
          consumer_key: v.string(),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enrollment_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group_matching_mode: v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.\n\n',
            ),
          ),
          has_jwks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          profile_url: v.string(),
          provider_type: v.string(),
          request_token_url: v.string(),
          search: v.string(),
          slug: v.string(),
          user_matching_mode: v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/oauth/', sValidator('json', OAuthSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/oauth/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/oauth/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', OAuthSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/oauth/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/oauth/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', PatchedOAuthSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/oauth/source_types/',
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/plex/',
    sValidator(
      'query',
      v.partial(
        v.object({
          allow_friends: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          client_id: v.string(),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enrollment_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group_matching_mode: v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.\n\n',
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          search: v.string(),
          slug: v.string(),
          user_matching_mode: v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/plex/', sValidator('json', PlexSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/plex/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/plex/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', PlexSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/plex/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/plex/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', PatchedPlexSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/plex/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/plex/redeem_token/',
    sValidator('query', v.partial(v.object({ slug: v.string() }))),
    sValidator('json', PlexTokenRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/plex/redeem_token_authenticated/',
    sValidator('query', v.partial(v.object({ slug: v.string() }))),
    sValidator('json', PlexTokenRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/',
    sValidator(
      'query',
      v.partial(
        v.object({
          allow_idp_initiated: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          binding_type: BindingTypeEnumSchema,
          digest_algorithm: DigestAlgorithmEnumSchema,
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enrollment_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          force_authn: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          issuer_override: v.string(),
          managed: v.string(),
          name: v.string(),
          name_id_policy: v.pipe(
            SAMLNameIDPolicyEnumSchema,
            v.description(
              'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          pre_authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
          signature_algorithm: SignatureAlgorithmEnumSchema,
          signed_assertion: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          signed_response: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          signing_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          slo_url: v.string(),
          slug: v.string(),
          sso_url: v.string(),
          temporary_user_delete_after: v.string(),
          user_matching_mode: v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            ),
          ),
          verification_kp: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/saml/', sValidator('json', SAMLSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/saml/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/saml/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', SAMLSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/saml/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/saml/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', PatchedSAMLSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/:slug/metadata/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/saml/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim/',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
          slug: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/scim/', sValidator('json', SCIMSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/scim/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/scim/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', SCIMSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/scim/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/scim/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', PatchedSCIMSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_groups/',
    sValidator(
      'query',
      v.partial(
        v.object({
          group__group_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group__name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/scim_groups/', sValidator('json', SCIMSourceGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/sources/scim_groups/:id/', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sources/scim_groups/:id/',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SCIMSourceGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sources/scim_groups/:id/', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sources/scim_groups/:id/',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PatchedSCIMSourceGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_groups/:id/used_by/',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_users/',
    sValidator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
          user__id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          user__username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/scim_users/', sValidator('json', SCIMSourceUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/sources/scim_users/:id/', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sources/scim_users/:id/',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SCIMSourceUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sources/scim_users/:id/', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sources/scim_users/:id/',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PatchedSCIMSourceUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/scim_users/:id/used_by/',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/telegram/',
    sValidator(
      'query',
      v.partial(
        v.object({
          authentication_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          bot_username: v.string(),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enrollment_flow: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          group_matching_mode: v.pipe(
            GroupMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing group should be used or a new group created.\n\n',
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          request_message_access: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
          slug: v.string(),
          user_matching_mode: v.pipe(
            UserMatchingModeEnumSchema,
            v.description(
              'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sources/telegram/', sValidator('json', TelegramSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sources/telegram/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/telegram/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', TelegramSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/telegram/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/telegram/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', PatchedTelegramSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources/telegram/:slug/connect_user/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    sValidator('json', TelegramAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/telegram/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/all/',
    sValidator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/all/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/user_connections/all/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UserSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/all/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/user_connections/all/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedUserSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/all/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/kerberos/',
    sValidator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/user_connections/kerberos/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UserKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/kerberos/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/user_connections/kerberos/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedUserKerberosSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/kerberos/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/ldap/',
    sValidator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/user_connections/ldap/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UserLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/ldap/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/user_connections/ldap/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedUserLDAPSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/ldap/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/oauth/',
    sValidator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/user_connections/oauth/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UserOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/oauth/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/user_connections/oauth/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedUserOAuthSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/oauth/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/plex/',
    sValidator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/user_connections/plex/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UserPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/plex/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/user_connections/plex/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedUserPlexSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/plex/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/saml/',
    sValidator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/user_connections/saml/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UserSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/saml/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/user_connections/saml/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedUserSAMLSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/saml/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/telegram/',
    sValidator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          source__slug: v.string(),
          user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/user_connections/telegram/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UserTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/user_connections/telegram/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/user_connections/telegram/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PatchedUserTelegramSourceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/user_connections/telegram/:id/used_by/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
