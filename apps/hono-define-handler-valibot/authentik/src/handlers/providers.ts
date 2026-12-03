import { Hono } from 'hono'
import {
  getProvidersAllIndexHandler,
  getProvidersAllIdIndexHandler,
  deleteProvidersAllIdIndexHandler,
  getProvidersAllIdUsedByIndexHandler,
  getProvidersAllTypesIndexHandler,
  getProvidersGoogleWorkspaceIndexHandler,
  postProvidersGoogleWorkspaceIndexHandler,
  getProvidersGoogleWorkspaceIdIndexHandler,
  putProvidersGoogleWorkspaceIdIndexHandler,
  deleteProvidersGoogleWorkspaceIdIndexHandler,
  patchProvidersGoogleWorkspaceIdIndexHandler,
  postProvidersGoogleWorkspaceIdSyncObjectIndexHandler,
  getProvidersGoogleWorkspaceIdSyncStatusIndexHandler,
  getProvidersGoogleWorkspaceIdUsedByIndexHandler,
  getProvidersGoogleWorkspaceGroupsIndexHandler,
  postProvidersGoogleWorkspaceGroupsIndexHandler,
  getProvidersGoogleWorkspaceGroupsIdIndexHandler,
  deleteProvidersGoogleWorkspaceGroupsIdIndexHandler,
  getProvidersGoogleWorkspaceGroupsIdUsedByIndexHandler,
  getProvidersGoogleWorkspaceUsersIndexHandler,
  postProvidersGoogleWorkspaceUsersIndexHandler,
  getProvidersGoogleWorkspaceUsersIdIndexHandler,
  deleteProvidersGoogleWorkspaceUsersIdIndexHandler,
  getProvidersGoogleWorkspaceUsersIdUsedByIndexHandler,
  getProvidersLdapIndexHandler,
  postProvidersLdapIndexHandler,
  getProvidersLdapIdIndexHandler,
  putProvidersLdapIdIndexHandler,
  deleteProvidersLdapIdIndexHandler,
  patchProvidersLdapIdIndexHandler,
  getProvidersLdapIdUsedByIndexHandler,
  getProvidersMicrosoftEntraIndexHandler,
  postProvidersMicrosoftEntraIndexHandler,
  getProvidersMicrosoftEntraIdIndexHandler,
  putProvidersMicrosoftEntraIdIndexHandler,
  deleteProvidersMicrosoftEntraIdIndexHandler,
  patchProvidersMicrosoftEntraIdIndexHandler,
  postProvidersMicrosoftEntraIdSyncObjectIndexHandler,
  getProvidersMicrosoftEntraIdSyncStatusIndexHandler,
  getProvidersMicrosoftEntraIdUsedByIndexHandler,
  getProvidersMicrosoftEntraGroupsIndexHandler,
  postProvidersMicrosoftEntraGroupsIndexHandler,
  getProvidersMicrosoftEntraGroupsIdIndexHandler,
  deleteProvidersMicrosoftEntraGroupsIdIndexHandler,
  getProvidersMicrosoftEntraGroupsIdUsedByIndexHandler,
  getProvidersMicrosoftEntraUsersIndexHandler,
  postProvidersMicrosoftEntraUsersIndexHandler,
  getProvidersMicrosoftEntraUsersIdIndexHandler,
  deleteProvidersMicrosoftEntraUsersIdIndexHandler,
  getProvidersMicrosoftEntraUsersIdUsedByIndexHandler,
  getProvidersOauth2IndexHandler,
  postProvidersOauth2IndexHandler,
  getProvidersOauth2DcrIndexHandler,
  postProvidersOauth2DcrIndexHandler,
  getProvidersOauth2DcrPbmUuidIndexHandler,
  putProvidersOauth2DcrPbmUuidIndexHandler,
  deleteProvidersOauth2DcrPbmUuidIndexHandler,
  patchProvidersOauth2DcrPbmUuidIndexHandler,
  getProvidersOauth2IdIndexHandler,
  putProvidersOauth2IdIndexHandler,
  deleteProvidersOauth2IdIndexHandler,
  patchProvidersOauth2IdIndexHandler,
  getProvidersOauth2IdPreviewUserIndexHandler,
  getProvidersOauth2IdSetupUrlsIndexHandler,
  getProvidersOauth2IdUsedByIndexHandler,
  getProvidersProxyIndexHandler,
  postProvidersProxyIndexHandler,
  getProvidersProxyIdIndexHandler,
  putProvidersProxyIdIndexHandler,
  deleteProvidersProxyIdIndexHandler,
  patchProvidersProxyIdIndexHandler,
  getProvidersProxyIdUsedByIndexHandler,
  getProvidersRacIndexHandler,
  postProvidersRacIndexHandler,
  getProvidersRacIdIndexHandler,
  putProvidersRacIdIndexHandler,
  deleteProvidersRacIdIndexHandler,
  patchProvidersRacIdIndexHandler,
  getProvidersRacIdUsedByIndexHandler,
  getProvidersRadiusIndexHandler,
  postProvidersRadiusIndexHandler,
  getProvidersRadiusIdIndexHandler,
  putProvidersRadiusIdIndexHandler,
  deleteProvidersRadiusIdIndexHandler,
  patchProvidersRadiusIdIndexHandler,
  getProvidersRadiusIdUsedByIndexHandler,
  getProvidersSamlIndexHandler,
  postProvidersSamlIndexHandler,
  getProvidersSamlIdIndexHandler,
  putProvidersSamlIdIndexHandler,
  deleteProvidersSamlIdIndexHandler,
  patchProvidersSamlIdIndexHandler,
  getProvidersSamlIdMetadataIndexHandler,
  getProvidersSamlIdPreviewUserIndexHandler,
  getProvidersSamlIdUsedByIndexHandler,
  postProvidersSamlImportMetadataIndexHandler,
  getProvidersScimIndexHandler,
  postProvidersScimIndexHandler,
  getProvidersScimIdIndexHandler,
  putProvidersScimIdIndexHandler,
  deleteProvidersScimIdIndexHandler,
  patchProvidersScimIdIndexHandler,
  postProvidersScimIdSyncObjectIndexHandler,
  getProvidersScimIdSyncStatusIndexHandler,
  getProvidersScimIdUsedByIndexHandler,
  getProvidersScimGroupsIndexHandler,
  postProvidersScimGroupsIndexHandler,
  getProvidersScimGroupsIdIndexHandler,
  deleteProvidersScimGroupsIdIndexHandler,
  getProvidersScimGroupsIdUsedByIndexHandler,
  getProvidersScimUsersIndexHandler,
  postProvidersScimUsersIndexHandler,
  getProvidersScimUsersIdIndexHandler,
  deleteProvidersScimUsersIdIndexHandler,
  getProvidersScimUsersIdUsedByIndexHandler,
  getProvidersSsfIndexHandler,
  postProvidersSsfIndexHandler,
  getProvidersSsfIdIndexHandler,
  putProvidersSsfIdIndexHandler,
  deleteProvidersSsfIdIndexHandler,
  patchProvidersSsfIdIndexHandler,
  getProvidersSsfIdUsedByIndexHandler,
  getProvidersWsfedIndexHandler,
  postProvidersWsfedIndexHandler,
  getProvidersWsfedIdIndexHandler,
  putProvidersWsfedIdIndexHandler,
  deleteProvidersWsfedIdIndexHandler,
  patchProvidersWsfedIdIndexHandler,
  getProvidersWsfedIdMetadataIndexHandler,
  getProvidersWsfedIdPreviewUserIndexHandler,
  getProvidersWsfedIdUsedByIndexHandler,
} from '../routes'

export const providersHandler = new Hono()
  .get(
    '/providers/all/',
    getProvidersAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/all/:id/',
    getProvidersAllIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/all/:id/',
    deleteProvidersAllIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/all/:id/used_by/',
    getProvidersAllIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/all/types/',
    getProvidersAllTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace/',
    getProvidersGoogleWorkspaceIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/google_workspace/',
    postProvidersGoogleWorkspaceIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace/:id/',
    getProvidersGoogleWorkspaceIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/google_workspace/:id/',
    putProvidersGoogleWorkspaceIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/google_workspace/:id/',
    deleteProvidersGoogleWorkspaceIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/google_workspace/:id/',
    patchProvidersGoogleWorkspaceIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/google_workspace/:id/sync/object/',
    postProvidersGoogleWorkspaceIdSyncObjectIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace/:id/sync/status/',
    getProvidersGoogleWorkspaceIdSyncStatusIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace/:id/used_by/',
    getProvidersGoogleWorkspaceIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace_groups/',
    getProvidersGoogleWorkspaceGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/google_workspace_groups/',
    postProvidersGoogleWorkspaceGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace_groups/:id/',
    getProvidersGoogleWorkspaceGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/google_workspace_groups/:id/',
    deleteProvidersGoogleWorkspaceGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace_groups/:id/used_by/',
    getProvidersGoogleWorkspaceGroupsIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace_users/',
    getProvidersGoogleWorkspaceUsersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/google_workspace_users/',
    postProvidersGoogleWorkspaceUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace_users/:id/',
    getProvidersGoogleWorkspaceUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/google_workspace_users/:id/',
    deleteProvidersGoogleWorkspaceUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/google_workspace_users/:id/used_by/',
    getProvidersGoogleWorkspaceUsersIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/ldap/',
    getProvidersLdapIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/ldap/',
    postProvidersLdapIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/ldap/:id/',
    getProvidersLdapIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/ldap/:id/',
    putProvidersLdapIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/ldap/:id/',
    deleteProvidersLdapIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/ldap/:id/',
    patchProvidersLdapIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/ldap/:id/used_by/',
    getProvidersLdapIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra/',
    getProvidersMicrosoftEntraIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/microsoft_entra/',
    postProvidersMicrosoftEntraIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra/:id/',
    getProvidersMicrosoftEntraIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/microsoft_entra/:id/',
    putProvidersMicrosoftEntraIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/microsoft_entra/:id/',
    deleteProvidersMicrosoftEntraIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/microsoft_entra/:id/',
    patchProvidersMicrosoftEntraIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/microsoft_entra/:id/sync/object/',
    postProvidersMicrosoftEntraIdSyncObjectIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra/:id/sync/status/',
    getProvidersMicrosoftEntraIdSyncStatusIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra/:id/used_by/',
    getProvidersMicrosoftEntraIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra_groups/',
    getProvidersMicrosoftEntraGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/microsoft_entra_groups/',
    postProvidersMicrosoftEntraGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra_groups/:id/',
    getProvidersMicrosoftEntraGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/microsoft_entra_groups/:id/',
    deleteProvidersMicrosoftEntraGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra_groups/:id/used_by/',
    getProvidersMicrosoftEntraGroupsIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra_users/',
    getProvidersMicrosoftEntraUsersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/microsoft_entra_users/',
    postProvidersMicrosoftEntraUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra_users/:id/',
    getProvidersMicrosoftEntraUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/microsoft_entra_users/:id/',
    deleteProvidersMicrosoftEntraUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/microsoft_entra_users/:id/used_by/',
    getProvidersMicrosoftEntraUsersIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/oauth2/',
    getProvidersOauth2IndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/oauth2/',
    postProvidersOauth2IndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/oauth2-dcr/',
    getProvidersOauth2DcrIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/oauth2-dcr/',
    postProvidersOauth2DcrIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/oauth2-dcr/:pbm_uuid/',
    getProvidersOauth2DcrPbmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/oauth2-dcr/:pbm_uuid/',
    putProvidersOauth2DcrPbmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/oauth2-dcr/:pbm_uuid/',
    deleteProvidersOauth2DcrPbmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/oauth2-dcr/:pbm_uuid/',
    patchProvidersOauth2DcrPbmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/oauth2/:id/',
    getProvidersOauth2IdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/oauth2/:id/',
    putProvidersOauth2IdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/oauth2/:id/',
    deleteProvidersOauth2IdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/oauth2/:id/',
    patchProvidersOauth2IdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/oauth2/:id/preview_user/',
    getProvidersOauth2IdPreviewUserIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/oauth2/:id/setup_urls/',
    getProvidersOauth2IdSetupUrlsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/oauth2/:id/used_by/',
    getProvidersOauth2IdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/proxy/',
    getProvidersProxyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/proxy/',
    postProvidersProxyIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/proxy/:id/',
    getProvidersProxyIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/proxy/:id/',
    putProvidersProxyIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/proxy/:id/',
    deleteProvidersProxyIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/proxy/:id/',
    patchProvidersProxyIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/proxy/:id/used_by/',
    getProvidersProxyIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/rac/',
    getProvidersRacIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/rac/',
    postProvidersRacIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/rac/:id/',
    getProvidersRacIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/rac/:id/',
    putProvidersRacIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/rac/:id/',
    deleteProvidersRacIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/rac/:id/',
    patchProvidersRacIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/rac/:id/used_by/',
    getProvidersRacIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/radius/',
    getProvidersRadiusIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/radius/',
    postProvidersRadiusIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/radius/:id/',
    getProvidersRadiusIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/radius/:id/',
    putProvidersRadiusIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/radius/:id/',
    deleteProvidersRadiusIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/radius/:id/',
    patchProvidersRadiusIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/radius/:id/used_by/',
    getProvidersRadiusIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/saml/',
    getProvidersSamlIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/saml/',
    postProvidersSamlIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/saml/:id/',
    getProvidersSamlIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/saml/:id/',
    putProvidersSamlIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/saml/:id/',
    deleteProvidersSamlIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/saml/:id/',
    patchProvidersSamlIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/saml/:id/metadata/',
    getProvidersSamlIdMetadataIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/saml/:id/preview_user/',
    getProvidersSamlIdPreviewUserIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/saml/:id/used_by/',
    getProvidersSamlIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/saml/import_metadata/',
    postProvidersSamlImportMetadataIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim/',
    getProvidersScimIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/scim/',
    postProvidersScimIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim/:id/',
    getProvidersScimIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/scim/:id/',
    putProvidersScimIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/scim/:id/',
    deleteProvidersScimIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/scim/:id/',
    patchProvidersScimIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/scim/:id/sync/object/',
    postProvidersScimIdSyncObjectIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim/:id/sync/status/',
    getProvidersScimIdSyncStatusIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim/:id/used_by/',
    getProvidersScimIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim_groups/',
    getProvidersScimGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/scim_groups/',
    postProvidersScimGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim_groups/:id/',
    getProvidersScimGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/scim_groups/:id/',
    deleteProvidersScimGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim_groups/:id/used_by/',
    getProvidersScimGroupsIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim_users/',
    getProvidersScimUsersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/scim_users/',
    postProvidersScimUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim_users/:id/',
    getProvidersScimUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/scim_users/:id/',
    deleteProvidersScimUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/scim_users/:id/used_by/',
    getProvidersScimUsersIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/ssf/',
    getProvidersSsfIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/ssf/',
    postProvidersSsfIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/ssf/:id/',
    getProvidersSsfIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/ssf/:id/',
    putProvidersSsfIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/ssf/:id/',
    deleteProvidersSsfIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/ssf/:id/',
    patchProvidersSsfIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/ssf/:id/used_by/',
    getProvidersSsfIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/wsfed/',
    getProvidersWsfedIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/wsfed/',
    postProvidersWsfedIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/wsfed/:id/',
    getProvidersWsfedIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providers/wsfed/:id/',
    putProvidersWsfedIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/wsfed/:id/',
    deleteProvidersWsfedIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/providers/wsfed/:id/',
    patchProvidersWsfedIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/wsfed/:id/metadata/',
    getProvidersWsfedIdMetadataIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/wsfed/:id/preview_user/',
    getProvidersWsfedIdPreviewUserIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/wsfed/:id/used_by/',
    getProvidersWsfedIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
