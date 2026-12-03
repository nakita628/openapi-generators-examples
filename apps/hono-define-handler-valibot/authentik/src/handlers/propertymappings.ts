import { Hono } from 'hono'
import {
  getPropertymappingsAllIndexHandler,
  getPropertymappingsAllPmUuidIndexHandler,
  deletePropertymappingsAllPmUuidIndexHandler,
  postPropertymappingsAllPmUuidTestIndexHandler,
  getPropertymappingsAllPmUuidUsedByIndexHandler,
  getPropertymappingsAllTypesIndexHandler,
  getPropertymappingsNotificationIndexHandler,
  postPropertymappingsNotificationIndexHandler,
  getPropertymappingsNotificationPmUuidIndexHandler,
  putPropertymappingsNotificationPmUuidIndexHandler,
  deletePropertymappingsNotificationPmUuidIndexHandler,
  patchPropertymappingsNotificationPmUuidIndexHandler,
  getPropertymappingsNotificationPmUuidUsedByIndexHandler,
  getPropertymappingsProviderGoogleWorkspaceIndexHandler,
  postPropertymappingsProviderGoogleWorkspaceIndexHandler,
  getPropertymappingsProviderGoogleWorkspacePmUuidIndexHandler,
  putPropertymappingsProviderGoogleWorkspacePmUuidIndexHandler,
  deletePropertymappingsProviderGoogleWorkspacePmUuidIndexHandler,
  patchPropertymappingsProviderGoogleWorkspacePmUuidIndexHandler,
  getPropertymappingsProviderGoogleWorkspacePmUuidUsedByIndexHandler,
  getPropertymappingsProviderMicrosoftEntraIndexHandler,
  postPropertymappingsProviderMicrosoftEntraIndexHandler,
  getPropertymappingsProviderMicrosoftEntraPmUuidIndexHandler,
  putPropertymappingsProviderMicrosoftEntraPmUuidIndexHandler,
  deletePropertymappingsProviderMicrosoftEntraPmUuidIndexHandler,
  patchPropertymappingsProviderMicrosoftEntraPmUuidIndexHandler,
  getPropertymappingsProviderMicrosoftEntraPmUuidUsedByIndexHandler,
  getPropertymappingsProviderRacIndexHandler,
  postPropertymappingsProviderRacIndexHandler,
  getPropertymappingsProviderRacPmUuidIndexHandler,
  putPropertymappingsProviderRacPmUuidIndexHandler,
  deletePropertymappingsProviderRacPmUuidIndexHandler,
  patchPropertymappingsProviderRacPmUuidIndexHandler,
  getPropertymappingsProviderRacPmUuidUsedByIndexHandler,
  getPropertymappingsProviderRadiusIndexHandler,
  postPropertymappingsProviderRadiusIndexHandler,
  getPropertymappingsProviderRadiusPmUuidIndexHandler,
  putPropertymappingsProviderRadiusPmUuidIndexHandler,
  deletePropertymappingsProviderRadiusPmUuidIndexHandler,
  patchPropertymappingsProviderRadiusPmUuidIndexHandler,
  getPropertymappingsProviderRadiusPmUuidUsedByIndexHandler,
  getPropertymappingsProviderSamlIndexHandler,
  postPropertymappingsProviderSamlIndexHandler,
  getPropertymappingsProviderSamlPmUuidIndexHandler,
  putPropertymappingsProviderSamlPmUuidIndexHandler,
  deletePropertymappingsProviderSamlPmUuidIndexHandler,
  patchPropertymappingsProviderSamlPmUuidIndexHandler,
  getPropertymappingsProviderSamlPmUuidUsedByIndexHandler,
  getPropertymappingsProviderScimIndexHandler,
  postPropertymappingsProviderScimIndexHandler,
  getPropertymappingsProviderScimPmUuidIndexHandler,
  putPropertymappingsProviderScimPmUuidIndexHandler,
  deletePropertymappingsProviderScimPmUuidIndexHandler,
  patchPropertymappingsProviderScimPmUuidIndexHandler,
  getPropertymappingsProviderScimPmUuidUsedByIndexHandler,
  getPropertymappingsProviderScopeIndexHandler,
  postPropertymappingsProviderScopeIndexHandler,
  getPropertymappingsProviderScopePmUuidIndexHandler,
  putPropertymappingsProviderScopePmUuidIndexHandler,
  deletePropertymappingsProviderScopePmUuidIndexHandler,
  patchPropertymappingsProviderScopePmUuidIndexHandler,
  getPropertymappingsProviderScopePmUuidUsedByIndexHandler,
  getPropertymappingsSourceKerberosIndexHandler,
  postPropertymappingsSourceKerberosIndexHandler,
  getPropertymappingsSourceKerberosPmUuidIndexHandler,
  putPropertymappingsSourceKerberosPmUuidIndexHandler,
  deletePropertymappingsSourceKerberosPmUuidIndexHandler,
  patchPropertymappingsSourceKerberosPmUuidIndexHandler,
  getPropertymappingsSourceKerberosPmUuidUsedByIndexHandler,
  getPropertymappingsSourceLdapIndexHandler,
  postPropertymappingsSourceLdapIndexHandler,
  getPropertymappingsSourceLdapPmUuidIndexHandler,
  putPropertymappingsSourceLdapPmUuidIndexHandler,
  deletePropertymappingsSourceLdapPmUuidIndexHandler,
  patchPropertymappingsSourceLdapPmUuidIndexHandler,
  getPropertymappingsSourceLdapPmUuidUsedByIndexHandler,
  getPropertymappingsSourceOauthIndexHandler,
  postPropertymappingsSourceOauthIndexHandler,
  getPropertymappingsSourceOauthPmUuidIndexHandler,
  putPropertymappingsSourceOauthPmUuidIndexHandler,
  deletePropertymappingsSourceOauthPmUuidIndexHandler,
  patchPropertymappingsSourceOauthPmUuidIndexHandler,
  getPropertymappingsSourceOauthPmUuidUsedByIndexHandler,
  getPropertymappingsSourcePlexIndexHandler,
  postPropertymappingsSourcePlexIndexHandler,
  getPropertymappingsSourcePlexPmUuidIndexHandler,
  putPropertymappingsSourcePlexPmUuidIndexHandler,
  deletePropertymappingsSourcePlexPmUuidIndexHandler,
  patchPropertymappingsSourcePlexPmUuidIndexHandler,
  getPropertymappingsSourcePlexPmUuidUsedByIndexHandler,
  getPropertymappingsSourceSamlIndexHandler,
  postPropertymappingsSourceSamlIndexHandler,
  getPropertymappingsSourceSamlPmUuidIndexHandler,
  putPropertymappingsSourceSamlPmUuidIndexHandler,
  deletePropertymappingsSourceSamlPmUuidIndexHandler,
  patchPropertymappingsSourceSamlPmUuidIndexHandler,
  getPropertymappingsSourceSamlPmUuidUsedByIndexHandler,
  getPropertymappingsSourceScimIndexHandler,
  postPropertymappingsSourceScimIndexHandler,
  getPropertymappingsSourceScimPmUuidIndexHandler,
  putPropertymappingsSourceScimPmUuidIndexHandler,
  deletePropertymappingsSourceScimPmUuidIndexHandler,
  patchPropertymappingsSourceScimPmUuidIndexHandler,
  getPropertymappingsSourceScimPmUuidUsedByIndexHandler,
  getPropertymappingsSourceTelegramIndexHandler,
  postPropertymappingsSourceTelegramIndexHandler,
  getPropertymappingsSourceTelegramPmUuidIndexHandler,
  putPropertymappingsSourceTelegramPmUuidIndexHandler,
  deletePropertymappingsSourceTelegramPmUuidIndexHandler,
  patchPropertymappingsSourceTelegramPmUuidIndexHandler,
  getPropertymappingsSourceTelegramPmUuidUsedByIndexHandler,
} from '../routes'

export const propertymappingsHandler = new Hono()
  .get(
    '/propertymappings/all/',
    getPropertymappingsAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/all/:pm_uuid/',
    getPropertymappingsAllPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/all/:pm_uuid/',
    deletePropertymappingsAllPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/all/:pm_uuid/test/',
    postPropertymappingsAllPmUuidTestIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/all/:pm_uuid/used_by/',
    getPropertymappingsAllPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/all/types/',
    getPropertymappingsAllTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/notification/',
    getPropertymappingsNotificationIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/notification/',
    postPropertymappingsNotificationIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/notification/:pm_uuid/',
    getPropertymappingsNotificationPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/notification/:pm_uuid/',
    putPropertymappingsNotificationPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/notification/:pm_uuid/',
    deletePropertymappingsNotificationPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/notification/:pm_uuid/',
    patchPropertymappingsNotificationPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/notification/:pm_uuid/used_by/',
    getPropertymappingsNotificationPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/google_workspace/',
    getPropertymappingsProviderGoogleWorkspaceIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/provider/google_workspace/',
    postPropertymappingsProviderGoogleWorkspaceIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    getPropertymappingsProviderGoogleWorkspacePmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    putPropertymappingsProviderGoogleWorkspacePmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    deletePropertymappingsProviderGoogleWorkspacePmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    patchPropertymappingsProviderGoogleWorkspacePmUuidIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/used_by/',
    getPropertymappingsProviderGoogleWorkspacePmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/microsoft_entra/',
    getPropertymappingsProviderMicrosoftEntraIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/provider/microsoft_entra/',
    postPropertymappingsProviderMicrosoftEntraIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    getPropertymappingsProviderMicrosoftEntraPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    putPropertymappingsProviderMicrosoftEntraPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    deletePropertymappingsProviderMicrosoftEntraPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    patchPropertymappingsProviderMicrosoftEntraPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/used_by/',
    getPropertymappingsProviderMicrosoftEntraPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/rac/',
    getPropertymappingsProviderRacIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/provider/rac/',
    postPropertymappingsProviderRacIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/',
    getPropertymappingsProviderRacPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/provider/rac/:pm_uuid/',
    putPropertymappingsProviderRacPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/provider/rac/:pm_uuid/',
    deletePropertymappingsProviderRacPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/provider/rac/:pm_uuid/',
    patchPropertymappingsProviderRacPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/used_by/',
    getPropertymappingsProviderRacPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/radius/',
    getPropertymappingsProviderRadiusIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/provider/radius/',
    postPropertymappingsProviderRadiusIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/',
    getPropertymappingsProviderRadiusPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/provider/radius/:pm_uuid/',
    putPropertymappingsProviderRadiusPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/provider/radius/:pm_uuid/',
    deletePropertymappingsProviderRadiusPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/provider/radius/:pm_uuid/',
    patchPropertymappingsProviderRadiusPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/used_by/',
    getPropertymappingsProviderRadiusPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/saml/',
    getPropertymappingsProviderSamlIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/provider/saml/',
    postPropertymappingsProviderSamlIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/',
    getPropertymappingsProviderSamlPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/provider/saml/:pm_uuid/',
    putPropertymappingsProviderSamlPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/provider/saml/:pm_uuid/',
    deletePropertymappingsProviderSamlPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/provider/saml/:pm_uuid/',
    patchPropertymappingsProviderSamlPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/used_by/',
    getPropertymappingsProviderSamlPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/scim/',
    getPropertymappingsProviderScimIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/provider/scim/',
    postPropertymappingsProviderScimIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/scim/:pm_uuid/',
    getPropertymappingsProviderScimPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/provider/scim/:pm_uuid/',
    putPropertymappingsProviderScimPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/provider/scim/:pm_uuid/',
    deletePropertymappingsProviderScimPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/provider/scim/:pm_uuid/',
    patchPropertymappingsProviderScimPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/scim/:pm_uuid/used_by/',
    getPropertymappingsProviderScimPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/scope/',
    getPropertymappingsProviderScopeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/provider/scope/',
    postPropertymappingsProviderScopeIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/',
    getPropertymappingsProviderScopePmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/provider/scope/:pm_uuid/',
    putPropertymappingsProviderScopePmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/provider/scope/:pm_uuid/',
    deletePropertymappingsProviderScopePmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/provider/scope/:pm_uuid/',
    patchPropertymappingsProviderScopePmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/used_by/',
    getPropertymappingsProviderScopePmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/kerberos/',
    getPropertymappingsSourceKerberosIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/source/kerberos/',
    postPropertymappingsSourceKerberosIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/',
    getPropertymappingsSourceKerberosPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/source/kerberos/:pm_uuid/',
    putPropertymappingsSourceKerberosPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/source/kerberos/:pm_uuid/',
    deletePropertymappingsSourceKerberosPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/source/kerberos/:pm_uuid/',
    patchPropertymappingsSourceKerberosPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/used_by/',
    getPropertymappingsSourceKerberosPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/ldap/',
    getPropertymappingsSourceLdapIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/source/ldap/',
    postPropertymappingsSourceLdapIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/',
    getPropertymappingsSourceLdapPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/source/ldap/:pm_uuid/',
    putPropertymappingsSourceLdapPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/source/ldap/:pm_uuid/',
    deletePropertymappingsSourceLdapPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/source/ldap/:pm_uuid/',
    patchPropertymappingsSourceLdapPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/used_by/',
    getPropertymappingsSourceLdapPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/oauth/',
    getPropertymappingsSourceOauthIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/source/oauth/',
    postPropertymappingsSourceOauthIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/',
    getPropertymappingsSourceOauthPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/source/oauth/:pm_uuid/',
    putPropertymappingsSourceOauthPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/source/oauth/:pm_uuid/',
    deletePropertymappingsSourceOauthPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/source/oauth/:pm_uuid/',
    patchPropertymappingsSourceOauthPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/used_by/',
    getPropertymappingsSourceOauthPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/plex/',
    getPropertymappingsSourcePlexIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/source/plex/',
    postPropertymappingsSourcePlexIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/',
    getPropertymappingsSourcePlexPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/source/plex/:pm_uuid/',
    putPropertymappingsSourcePlexPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/source/plex/:pm_uuid/',
    deletePropertymappingsSourcePlexPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/source/plex/:pm_uuid/',
    patchPropertymappingsSourcePlexPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/used_by/',
    getPropertymappingsSourcePlexPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/saml/',
    getPropertymappingsSourceSamlIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/source/saml/',
    postPropertymappingsSourceSamlIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/',
    getPropertymappingsSourceSamlPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/source/saml/:pm_uuid/',
    putPropertymappingsSourceSamlPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/source/saml/:pm_uuid/',
    deletePropertymappingsSourceSamlPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/source/saml/:pm_uuid/',
    patchPropertymappingsSourceSamlPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/used_by/',
    getPropertymappingsSourceSamlPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/scim/',
    getPropertymappingsSourceScimIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/source/scim/',
    postPropertymappingsSourceScimIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/',
    getPropertymappingsSourceScimPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/source/scim/:pm_uuid/',
    putPropertymappingsSourceScimPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/source/scim/:pm_uuid/',
    deletePropertymappingsSourceScimPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/source/scim/:pm_uuid/',
    patchPropertymappingsSourceScimPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/used_by/',
    getPropertymappingsSourceScimPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/telegram/',
    getPropertymappingsSourceTelegramIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/propertymappings/source/telegram/',
    postPropertymappingsSourceTelegramIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/',
    getPropertymappingsSourceTelegramPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/propertymappings/source/telegram/:pm_uuid/',
    putPropertymappingsSourceTelegramPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/propertymappings/source/telegram/:pm_uuid/',
    deletePropertymappingsSourceTelegramPmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/propertymappings/source/telegram/:pm_uuid/',
    patchPropertymappingsSourceTelegramPmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/used_by/',
    getPropertymappingsSourceTelegramPmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
