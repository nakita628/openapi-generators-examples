import { Hono } from 'hono'
import {
  getSourcesAllIndexHandler,
  getSourcesAllSlugIndexHandler,
  deleteSourcesAllSlugIndexHandler,
  getSourcesAllSlugUsedByIndexHandler,
  getSourcesAllTypesIndexHandler,
  getSourcesAllUserSettingsIndexHandler,
  getSourcesGroupConnectionsAllIndexHandler,
  getSourcesGroupConnectionsAllIdIndexHandler,
  putSourcesGroupConnectionsAllIdIndexHandler,
  deleteSourcesGroupConnectionsAllIdIndexHandler,
  patchSourcesGroupConnectionsAllIdIndexHandler,
  getSourcesGroupConnectionsAllIdUsedByIndexHandler,
  getSourcesGroupConnectionsKerberosIndexHandler,
  postSourcesGroupConnectionsKerberosIndexHandler,
  getSourcesGroupConnectionsKerberosIdIndexHandler,
  putSourcesGroupConnectionsKerberosIdIndexHandler,
  deleteSourcesGroupConnectionsKerberosIdIndexHandler,
  patchSourcesGroupConnectionsKerberosIdIndexHandler,
  getSourcesGroupConnectionsKerberosIdUsedByIndexHandler,
  getSourcesGroupConnectionsLdapIndexHandler,
  postSourcesGroupConnectionsLdapIndexHandler,
  getSourcesGroupConnectionsLdapIdIndexHandler,
  putSourcesGroupConnectionsLdapIdIndexHandler,
  deleteSourcesGroupConnectionsLdapIdIndexHandler,
  patchSourcesGroupConnectionsLdapIdIndexHandler,
  getSourcesGroupConnectionsLdapIdUsedByIndexHandler,
  getSourcesGroupConnectionsOauthIndexHandler,
  postSourcesGroupConnectionsOauthIndexHandler,
  getSourcesGroupConnectionsOauthIdIndexHandler,
  putSourcesGroupConnectionsOauthIdIndexHandler,
  deleteSourcesGroupConnectionsOauthIdIndexHandler,
  patchSourcesGroupConnectionsOauthIdIndexHandler,
  getSourcesGroupConnectionsOauthIdUsedByIndexHandler,
  getSourcesGroupConnectionsPlexIndexHandler,
  postSourcesGroupConnectionsPlexIndexHandler,
  getSourcesGroupConnectionsPlexIdIndexHandler,
  putSourcesGroupConnectionsPlexIdIndexHandler,
  deleteSourcesGroupConnectionsPlexIdIndexHandler,
  patchSourcesGroupConnectionsPlexIdIndexHandler,
  getSourcesGroupConnectionsPlexIdUsedByIndexHandler,
  getSourcesGroupConnectionsSamlIndexHandler,
  postSourcesGroupConnectionsSamlIndexHandler,
  getSourcesGroupConnectionsSamlIdIndexHandler,
  putSourcesGroupConnectionsSamlIdIndexHandler,
  deleteSourcesGroupConnectionsSamlIdIndexHandler,
  patchSourcesGroupConnectionsSamlIdIndexHandler,
  getSourcesGroupConnectionsSamlIdUsedByIndexHandler,
  getSourcesGroupConnectionsTelegramIndexHandler,
  postSourcesGroupConnectionsTelegramIndexHandler,
  getSourcesGroupConnectionsTelegramIdIndexHandler,
  putSourcesGroupConnectionsTelegramIdIndexHandler,
  deleteSourcesGroupConnectionsTelegramIdIndexHandler,
  patchSourcesGroupConnectionsTelegramIdIndexHandler,
  getSourcesGroupConnectionsTelegramIdUsedByIndexHandler,
  getSourcesKerberosIndexHandler,
  postSourcesKerberosIndexHandler,
  getSourcesKerberosSlugIndexHandler,
  putSourcesKerberosSlugIndexHandler,
  deleteSourcesKerberosSlugIndexHandler,
  patchSourcesKerberosSlugIndexHandler,
  getSourcesKerberosSlugSyncStatusIndexHandler,
  getSourcesKerberosSlugUsedByIndexHandler,
  getSourcesLdapIndexHandler,
  postSourcesLdapIndexHandler,
  getSourcesLdapSlugIndexHandler,
  putSourcesLdapSlugIndexHandler,
  deleteSourcesLdapSlugIndexHandler,
  patchSourcesLdapSlugIndexHandler,
  getSourcesLdapSlugDebugIndexHandler,
  getSourcesLdapSlugSyncStatusIndexHandler,
  getSourcesLdapSlugUsedByIndexHandler,
  getSourcesOauthIndexHandler,
  postSourcesOauthIndexHandler,
  getSourcesOauthSlugIndexHandler,
  putSourcesOauthSlugIndexHandler,
  deleteSourcesOauthSlugIndexHandler,
  patchSourcesOauthSlugIndexHandler,
  getSourcesOauthSlugUsedByIndexHandler,
  getSourcesOauthSourceTypesIndexHandler,
  getSourcesPlexIndexHandler,
  postSourcesPlexIndexHandler,
  getSourcesPlexSlugIndexHandler,
  putSourcesPlexSlugIndexHandler,
  deleteSourcesPlexSlugIndexHandler,
  patchSourcesPlexSlugIndexHandler,
  getSourcesPlexSlugUsedByIndexHandler,
  postSourcesPlexRedeemTokenIndexHandler,
  postSourcesPlexRedeemTokenAuthenticatedIndexHandler,
  getSourcesSamlIndexHandler,
  postSourcesSamlIndexHandler,
  getSourcesSamlSlugIndexHandler,
  putSourcesSamlSlugIndexHandler,
  deleteSourcesSamlSlugIndexHandler,
  patchSourcesSamlSlugIndexHandler,
  getSourcesSamlSlugMetadataIndexHandler,
  getSourcesSamlSlugUsedByIndexHandler,
  getSourcesScimIndexHandler,
  postSourcesScimIndexHandler,
  getSourcesScimSlugIndexHandler,
  putSourcesScimSlugIndexHandler,
  deleteSourcesScimSlugIndexHandler,
  patchSourcesScimSlugIndexHandler,
  getSourcesScimSlugUsedByIndexHandler,
  getSourcesScimGroupsIndexHandler,
  postSourcesScimGroupsIndexHandler,
  getSourcesScimGroupsIdIndexHandler,
  putSourcesScimGroupsIdIndexHandler,
  deleteSourcesScimGroupsIdIndexHandler,
  patchSourcesScimGroupsIdIndexHandler,
  getSourcesScimGroupsIdUsedByIndexHandler,
  getSourcesScimUsersIndexHandler,
  postSourcesScimUsersIndexHandler,
  getSourcesScimUsersIdIndexHandler,
  putSourcesScimUsersIdIndexHandler,
  deleteSourcesScimUsersIdIndexHandler,
  patchSourcesScimUsersIdIndexHandler,
  getSourcesScimUsersIdUsedByIndexHandler,
  getSourcesTelegramIndexHandler,
  postSourcesTelegramIndexHandler,
  getSourcesTelegramSlugIndexHandler,
  putSourcesTelegramSlugIndexHandler,
  deleteSourcesTelegramSlugIndexHandler,
  patchSourcesTelegramSlugIndexHandler,
  postSourcesTelegramSlugConnectUserIndexHandler,
  getSourcesTelegramSlugUsedByIndexHandler,
  getSourcesUserConnectionsAllIndexHandler,
  getSourcesUserConnectionsAllIdIndexHandler,
  putSourcesUserConnectionsAllIdIndexHandler,
  deleteSourcesUserConnectionsAllIdIndexHandler,
  patchSourcesUserConnectionsAllIdIndexHandler,
  getSourcesUserConnectionsAllIdUsedByIndexHandler,
  getSourcesUserConnectionsKerberosIndexHandler,
  postSourcesUserConnectionsKerberosIndexHandler,
  getSourcesUserConnectionsKerberosIdIndexHandler,
  putSourcesUserConnectionsKerberosIdIndexHandler,
  deleteSourcesUserConnectionsKerberosIdIndexHandler,
  patchSourcesUserConnectionsKerberosIdIndexHandler,
  getSourcesUserConnectionsKerberosIdUsedByIndexHandler,
  getSourcesUserConnectionsLdapIndexHandler,
  postSourcesUserConnectionsLdapIndexHandler,
  getSourcesUserConnectionsLdapIdIndexHandler,
  putSourcesUserConnectionsLdapIdIndexHandler,
  deleteSourcesUserConnectionsLdapIdIndexHandler,
  patchSourcesUserConnectionsLdapIdIndexHandler,
  getSourcesUserConnectionsLdapIdUsedByIndexHandler,
  getSourcesUserConnectionsOauthIndexHandler,
  postSourcesUserConnectionsOauthIndexHandler,
  getSourcesUserConnectionsOauthIdIndexHandler,
  putSourcesUserConnectionsOauthIdIndexHandler,
  deleteSourcesUserConnectionsOauthIdIndexHandler,
  patchSourcesUserConnectionsOauthIdIndexHandler,
  getSourcesUserConnectionsOauthIdUsedByIndexHandler,
  getSourcesUserConnectionsPlexIndexHandler,
  postSourcesUserConnectionsPlexIndexHandler,
  getSourcesUserConnectionsPlexIdIndexHandler,
  putSourcesUserConnectionsPlexIdIndexHandler,
  deleteSourcesUserConnectionsPlexIdIndexHandler,
  patchSourcesUserConnectionsPlexIdIndexHandler,
  getSourcesUserConnectionsPlexIdUsedByIndexHandler,
  getSourcesUserConnectionsSamlIndexHandler,
  postSourcesUserConnectionsSamlIndexHandler,
  getSourcesUserConnectionsSamlIdIndexHandler,
  putSourcesUserConnectionsSamlIdIndexHandler,
  deleteSourcesUserConnectionsSamlIdIndexHandler,
  patchSourcesUserConnectionsSamlIdIndexHandler,
  getSourcesUserConnectionsSamlIdUsedByIndexHandler,
  getSourcesUserConnectionsTelegramIndexHandler,
  postSourcesUserConnectionsTelegramIndexHandler,
  getSourcesUserConnectionsTelegramIdIndexHandler,
  putSourcesUserConnectionsTelegramIdIndexHandler,
  deleteSourcesUserConnectionsTelegramIdIndexHandler,
  patchSourcesUserConnectionsTelegramIdIndexHandler,
  getSourcesUserConnectionsTelegramIdUsedByIndexHandler,
} from '../routes'

export const sourcesHandler = new Hono()
  .get(
    '/sources/all/',
    getSourcesAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/all/:slug/',
    getSourcesAllSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/all/:slug/',
    deleteSourcesAllSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/all/:slug/used_by/',
    getSourcesAllSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/all/types/',
    getSourcesAllTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/all/user_settings/',
    getSourcesAllUserSettingsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/all/',
    getSourcesGroupConnectionsAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/all/:id/',
    getSourcesGroupConnectionsAllIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/group_connections/all/:id/',
    putSourcesGroupConnectionsAllIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/group_connections/all/:id/',
    deleteSourcesGroupConnectionsAllIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/group_connections/all/:id/',
    patchSourcesGroupConnectionsAllIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/all/:id/used_by/',
    getSourcesGroupConnectionsAllIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/kerberos/',
    getSourcesGroupConnectionsKerberosIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/group_connections/kerberos/',
    postSourcesGroupConnectionsKerberosIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/kerberos/:id/',
    getSourcesGroupConnectionsKerberosIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/group_connections/kerberos/:id/',
    putSourcesGroupConnectionsKerberosIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/group_connections/kerberos/:id/',
    deleteSourcesGroupConnectionsKerberosIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/group_connections/kerberos/:id/',
    patchSourcesGroupConnectionsKerberosIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/kerberos/:id/used_by/',
    getSourcesGroupConnectionsKerberosIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/ldap/',
    getSourcesGroupConnectionsLdapIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/group_connections/ldap/',
    postSourcesGroupConnectionsLdapIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/ldap/:id/',
    getSourcesGroupConnectionsLdapIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/group_connections/ldap/:id/',
    putSourcesGroupConnectionsLdapIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/group_connections/ldap/:id/',
    deleteSourcesGroupConnectionsLdapIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/group_connections/ldap/:id/',
    patchSourcesGroupConnectionsLdapIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/ldap/:id/used_by/',
    getSourcesGroupConnectionsLdapIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/oauth/',
    getSourcesGroupConnectionsOauthIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/group_connections/oauth/',
    postSourcesGroupConnectionsOauthIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/oauth/:id/',
    getSourcesGroupConnectionsOauthIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/group_connections/oauth/:id/',
    putSourcesGroupConnectionsOauthIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/group_connections/oauth/:id/',
    deleteSourcesGroupConnectionsOauthIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/group_connections/oauth/:id/',
    patchSourcesGroupConnectionsOauthIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/oauth/:id/used_by/',
    getSourcesGroupConnectionsOauthIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/plex/',
    getSourcesGroupConnectionsPlexIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/group_connections/plex/',
    postSourcesGroupConnectionsPlexIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/plex/:id/',
    getSourcesGroupConnectionsPlexIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/group_connections/plex/:id/',
    putSourcesGroupConnectionsPlexIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/group_connections/plex/:id/',
    deleteSourcesGroupConnectionsPlexIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/group_connections/plex/:id/',
    patchSourcesGroupConnectionsPlexIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/plex/:id/used_by/',
    getSourcesGroupConnectionsPlexIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/saml/',
    getSourcesGroupConnectionsSamlIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/group_connections/saml/',
    postSourcesGroupConnectionsSamlIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/saml/:id/',
    getSourcesGroupConnectionsSamlIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/group_connections/saml/:id/',
    putSourcesGroupConnectionsSamlIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/group_connections/saml/:id/',
    deleteSourcesGroupConnectionsSamlIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/group_connections/saml/:id/',
    patchSourcesGroupConnectionsSamlIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/saml/:id/used_by/',
    getSourcesGroupConnectionsSamlIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/telegram/',
    getSourcesGroupConnectionsTelegramIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/group_connections/telegram/',
    postSourcesGroupConnectionsTelegramIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/telegram/:id/',
    getSourcesGroupConnectionsTelegramIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/group_connections/telegram/:id/',
    putSourcesGroupConnectionsTelegramIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/group_connections/telegram/:id/',
    deleteSourcesGroupConnectionsTelegramIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/group_connections/telegram/:id/',
    patchSourcesGroupConnectionsTelegramIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/group_connections/telegram/:id/used_by/',
    getSourcesGroupConnectionsTelegramIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/kerberos/',
    getSourcesKerberosIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/kerberos/',
    postSourcesKerberosIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/kerberos/:slug/',
    getSourcesKerberosSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/kerberos/:slug/',
    putSourcesKerberosSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/kerberos/:slug/',
    deleteSourcesKerberosSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/kerberos/:slug/',
    patchSourcesKerberosSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/kerberos/:slug/sync/status/',
    getSourcesKerberosSlugSyncStatusIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/kerberos/:slug/used_by/',
    getSourcesKerberosSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/ldap/',
    getSourcesLdapIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/ldap/',
    postSourcesLdapIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/ldap/:slug/',
    getSourcesLdapSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/ldap/:slug/',
    putSourcesLdapSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/ldap/:slug/',
    deleteSourcesLdapSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/ldap/:slug/',
    patchSourcesLdapSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/ldap/:slug/debug/',
    getSourcesLdapSlugDebugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/ldap/:slug/sync/status/',
    getSourcesLdapSlugSyncStatusIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/ldap/:slug/used_by/',
    getSourcesLdapSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/oauth/',
    getSourcesOauthIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/oauth/',
    postSourcesOauthIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/oauth/:slug/',
    getSourcesOauthSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/oauth/:slug/',
    putSourcesOauthSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/oauth/:slug/',
    deleteSourcesOauthSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/oauth/:slug/',
    patchSourcesOauthSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/oauth/:slug/used_by/',
    getSourcesOauthSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/oauth/source_types/',
    getSourcesOauthSourceTypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/plex/',
    getSourcesPlexIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/plex/',
    postSourcesPlexIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/plex/:slug/',
    getSourcesPlexSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/plex/:slug/',
    putSourcesPlexSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/plex/:slug/',
    deleteSourcesPlexSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/plex/:slug/',
    patchSourcesPlexSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/plex/:slug/used_by/',
    getSourcesPlexSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/plex/redeem_token/',
    postSourcesPlexRedeemTokenIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/plex/redeem_token_authenticated/',
    postSourcesPlexRedeemTokenAuthenticatedIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/saml/',
    getSourcesSamlIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/saml/',
    postSourcesSamlIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/saml/:slug/',
    getSourcesSamlSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/saml/:slug/',
    putSourcesSamlSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/saml/:slug/',
    deleteSourcesSamlSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/saml/:slug/',
    patchSourcesSamlSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/saml/:slug/metadata/',
    getSourcesSamlSlugMetadataIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/saml/:slug/used_by/',
    getSourcesSamlSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim/',
    getSourcesScimIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/scim/',
    postSourcesScimIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim/:slug/',
    getSourcesScimSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/scim/:slug/',
    putSourcesScimSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/scim/:slug/',
    deleteSourcesScimSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/scim/:slug/',
    patchSourcesScimSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim/:slug/used_by/',
    getSourcesScimSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim_groups/',
    getSourcesScimGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/scim_groups/',
    postSourcesScimGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim_groups/:id/',
    getSourcesScimGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/scim_groups/:id/',
    putSourcesScimGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/scim_groups/:id/',
    deleteSourcesScimGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/scim_groups/:id/',
    patchSourcesScimGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim_groups/:id/used_by/',
    getSourcesScimGroupsIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim_users/',
    getSourcesScimUsersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/scim_users/',
    postSourcesScimUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim_users/:id/',
    getSourcesScimUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/scim_users/:id/',
    putSourcesScimUsersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/scim_users/:id/',
    deleteSourcesScimUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/scim_users/:id/',
    patchSourcesScimUsersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/scim_users/:id/used_by/',
    getSourcesScimUsersIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/telegram/',
    getSourcesTelegramIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/telegram/',
    postSourcesTelegramIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/telegram/:slug/',
    getSourcesTelegramSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/telegram/:slug/',
    putSourcesTelegramSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/telegram/:slug/',
    deleteSourcesTelegramSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/telegram/:slug/',
    patchSourcesTelegramSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/telegram/:slug/connect_user/',
    postSourcesTelegramSlugConnectUserIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/telegram/:slug/used_by/',
    getSourcesTelegramSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/all/',
    getSourcesUserConnectionsAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/all/:id/',
    getSourcesUserConnectionsAllIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/user_connections/all/:id/',
    putSourcesUserConnectionsAllIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/user_connections/all/:id/',
    deleteSourcesUserConnectionsAllIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/user_connections/all/:id/',
    patchSourcesUserConnectionsAllIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/all/:id/used_by/',
    getSourcesUserConnectionsAllIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/kerberos/',
    getSourcesUserConnectionsKerberosIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/user_connections/kerberos/',
    postSourcesUserConnectionsKerberosIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/kerberos/:id/',
    getSourcesUserConnectionsKerberosIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/user_connections/kerberos/:id/',
    putSourcesUserConnectionsKerberosIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/user_connections/kerberos/:id/',
    deleteSourcesUserConnectionsKerberosIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/user_connections/kerberos/:id/',
    patchSourcesUserConnectionsKerberosIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/kerberos/:id/used_by/',
    getSourcesUserConnectionsKerberosIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/ldap/',
    getSourcesUserConnectionsLdapIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/user_connections/ldap/',
    postSourcesUserConnectionsLdapIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/ldap/:id/',
    getSourcesUserConnectionsLdapIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/user_connections/ldap/:id/',
    putSourcesUserConnectionsLdapIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/user_connections/ldap/:id/',
    deleteSourcesUserConnectionsLdapIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/user_connections/ldap/:id/',
    patchSourcesUserConnectionsLdapIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/ldap/:id/used_by/',
    getSourcesUserConnectionsLdapIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/oauth/',
    getSourcesUserConnectionsOauthIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/user_connections/oauth/',
    postSourcesUserConnectionsOauthIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/oauth/:id/',
    getSourcesUserConnectionsOauthIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/user_connections/oauth/:id/',
    putSourcesUserConnectionsOauthIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/user_connections/oauth/:id/',
    deleteSourcesUserConnectionsOauthIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/user_connections/oauth/:id/',
    patchSourcesUserConnectionsOauthIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/oauth/:id/used_by/',
    getSourcesUserConnectionsOauthIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/plex/',
    getSourcesUserConnectionsPlexIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/user_connections/plex/',
    postSourcesUserConnectionsPlexIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/plex/:id/',
    getSourcesUserConnectionsPlexIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/user_connections/plex/:id/',
    putSourcesUserConnectionsPlexIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/user_connections/plex/:id/',
    deleteSourcesUserConnectionsPlexIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/user_connections/plex/:id/',
    patchSourcesUserConnectionsPlexIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/plex/:id/used_by/',
    getSourcesUserConnectionsPlexIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/saml/',
    getSourcesUserConnectionsSamlIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/user_connections/saml/',
    postSourcesUserConnectionsSamlIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/saml/:id/',
    getSourcesUserConnectionsSamlIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/user_connections/saml/:id/',
    putSourcesUserConnectionsSamlIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/user_connections/saml/:id/',
    deleteSourcesUserConnectionsSamlIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/user_connections/saml/:id/',
    patchSourcesUserConnectionsSamlIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/saml/:id/used_by/',
    getSourcesUserConnectionsSamlIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/telegram/',
    getSourcesUserConnectionsTelegramIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources/user_connections/telegram/',
    postSourcesUserConnectionsTelegramIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/telegram/:id/',
    getSourcesUserConnectionsTelegramIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/user_connections/telegram/:id/',
    putSourcesUserConnectionsTelegramIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/user_connections/telegram/:id/',
    deleteSourcesUserConnectionsTelegramIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/user_connections/telegram/:id/',
    patchSourcesUserConnectionsTelegramIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/user_connections/telegram/:id/used_by/',
    getSourcesUserConnectionsTelegramIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
