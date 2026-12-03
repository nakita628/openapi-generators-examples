import { Hono } from 'hono'
import {
  postSecurityProfileActivateHandler,
  getSecurityAuthenticateHandler,
  getSecurityRoleHandler,
  postSecurityRoleHandler,
  deleteSecurityRoleHandler,
  postSecurityApiKeyBulkUpdateHandler,
  putSecurityUserUsernamePasswordHandler,
  postSecurityUserUsernamePasswordHandler,
  putSecurityUserPasswordHandler,
  postSecurityUserPasswordHandler,
  postSecurityApiKeyIdsClearCacheHandler,
  postSecurityPrivilegeApplicationClearCacheHandler,
  postSecurityRealmRealmsClearCacheHandler,
  postSecurityRoleNameClearCacheHandler,
  postSecurityServiceNamespaceServiceCredentialTokenNameClearCacheHandler,
  putSecurityApiKeyCloneHandler,
  postSecurityApiKeyCloneHandler,
  getSecurityApiKeyHandler,
  putSecurityApiKeyHandler,
  postSecurityApiKeyHandler,
  deleteSecurityApiKeyHandler,
  postSecurityCrossClusterApiKeyHandler,
  putSecurityServiceNamespaceServiceCredentialTokenNameHandler,
  postSecurityServiceNamespaceServiceCredentialTokenNameHandler,
  deleteSecurityServiceNamespaceServiceCredentialTokenNameHandler,
  postSecurityServiceNamespaceServiceCredentialTokenHandler,
  postSecurityDelegatePkiHandler,
  getSecurityPrivilegeApplicationNameHandler,
  deleteSecurityPrivilegeApplicationNameHandler,
  getSecurityRoleNameHandler,
  putSecurityRoleNameHandler,
  postSecurityRoleNameHandler,
  deleteSecurityRoleNameHandler,
  getSecurityRoleMappingNameHandler,
  putSecurityRoleMappingNameHandler,
  postSecurityRoleMappingNameHandler,
  deleteSecurityRoleMappingNameHandler,
  getSecurityUserUsernameHandler,
  putSecurityUserUsernameHandler,
  postSecurityUserUsernameHandler,
  deleteSecurityUserUsernameHandler,
  getSecurityServiceNamespaceServiceHandler,
  putSecurityServiceNamespaceServiceHandler,
  deleteSecurityServiceNamespaceServiceHandler,
  putSecurityUserUsernameDisableHandler,
  postSecurityUserUsernameDisableHandler,
  putSecurityProfileUidDisableHandler,
  postSecurityProfileUidDisableHandler,
  putSecurityUserUsernameEnableHandler,
  postSecurityUserUsernameEnableHandler,
  putSecurityProfileUidEnableHandler,
  postSecurityProfileUidEnableHandler,
  getSecurityEnrollKibanaHandler,
  getSecurityEnrollNodeHandler,
  getSecurityPrivilegeBuiltinHandler,
  getSecurityPrivilegeHandler,
  putSecurityPrivilegeHandler,
  postSecurityPrivilegeHandler,
  getSecurityPrivilegeApplicationHandler,
  getSecurityRoleMappingHandler,
  getSecurityServiceNamespaceHandler,
  getSecurityServiceHandler,
  getSecurityServiceNamespaceServiceCredentialHandler,
  getSecuritySettingsHandler,
  putSecuritySettingsHandler,
  getSecurityStatsHandler,
  postSecurityOauth2TokenHandler,
  deleteSecurityOauth2TokenHandler,
  getSecurityUserHandler,
  getSecurityUserPrivilegesHandler,
  getSecurityProfileUidHandler,
  postSecurityApiKeyGrantHandler,
  getSecurityUserHasPrivilegesHandler,
  postSecurityUserHasPrivilegesHandler,
  getSecurityUserUserHasPrivilegesHandler,
  postSecurityUserUserHasPrivilegesHandler,
  getSecurityProfileHasPrivilegesHandler,
  postSecurityProfileHasPrivilegesHandler,
  postSecurityOidcAuthenticateHandler,
  postSecurityOidcLogoutHandler,
  postSecurityOidcPrepareHandler,
  getSecurityQueryApiKeyHandler,
  postSecurityQueryApiKeyHandler,
  getSecurityQueryRoleHandler,
  postSecurityQueryRoleHandler,
  getSecurityQueryUserHandler,
  postSecurityQueryUserHandler,
  postSecuritySamlAuthenticateHandler,
  postSecuritySamlCompleteLogoutHandler,
  postSecuritySamlInvalidateHandler,
  postSecuritySamlLogoutHandler,
  postSecuritySamlPrepareHandler,
  getSecuritySamlMetadataRealmNameHandler,
  getSecurityProfileSuggestHandler,
  postSecurityProfileSuggestHandler,
  putSecurityApiKeyIdHandler,
  putSecurityCrossClusterApiKeyIdHandler,
  putSecurityProfileUidDataHandler,
  postSecurityProfileUidDataHandler,
} from '../routes'

export const securityHandler = new Hono()
  .post(
    '/_security/profile/_activate',
    postSecurityProfileActivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/_authenticate',
    getSecurityAuthenticateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/role',
    getSecurityRoleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/role',
    postSecurityRoleHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_security/role',
    deleteSecurityRoleHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/api_key/_bulk_update',
    postSecurityApiKeyBulkUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/user/:username/_password',
    putSecurityUserUsernamePasswordHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/user/:username/_password',
    postSecurityUserUsernamePasswordHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/user/_password',
    putSecurityUserPasswordHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/user/_password',
    postSecurityUserPasswordHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/api_key/:ids/_clear_cache',
    postSecurityApiKeyIdsClearCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/privilege/:application/_clear_cache',
    postSecurityPrivilegeApplicationClearCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/realm/:realms/_clear_cache',
    postSecurityRealmRealmsClearCacheHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/role/:name/_clear_cache',
    postSecurityRoleNameClearCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name/_clear_cache',
    postSecurityServiceNamespaceServiceCredentialTokenNameClearCacheHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/_security/api_key/clone',
    putSecurityApiKeyCloneHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/api_key/clone',
    postSecurityApiKeyCloneHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/api_key',
    getSecurityApiKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/api_key',
    putSecurityApiKeyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/api_key',
    postSecurityApiKeyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_security/api_key',
    deleteSecurityApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/cross_cluster/api_key',
    postSecurityCrossClusterApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/service/:namespace/:service/credential/token/:name',
    putSecurityServiceNamespaceServiceCredentialTokenNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/service/:namespace/:service/credential/token/:name',
    postSecurityServiceNamespaceServiceCredentialTokenNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/_security/service/:namespace/:service/credential/token/:name',
    deleteSecurityServiceNamespaceServiceCredentialTokenNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_security/service/:namespace/:service/credential/token',
    postSecurityServiceNamespaceServiceCredentialTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/delegate_pki',
    postSecurityDelegatePkiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/privilege/:application/:name',
    getSecurityPrivilegeApplicationNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_security/privilege/:application/:name',
    deleteSecurityPrivilegeApplicationNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/role/:name',
    getSecurityRoleNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/role/:name',
    putSecurityRoleNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/role/:name',
    postSecurityRoleNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_security/role/:name',
    deleteSecurityRoleNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/role_mapping/:name',
    getSecurityRoleMappingNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/role_mapping/:name',
    putSecurityRoleMappingNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/role_mapping/:name',
    postSecurityRoleMappingNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_security/role_mapping/:name',
    deleteSecurityRoleMappingNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/user/:username',
    getSecurityUserUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/user/:username',
    putSecurityUserUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/user/:username',
    postSecurityUserUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_security/user/:username',
    deleteSecurityUserUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/service/:namespace/:service',
    getSecurityServiceNamespaceServiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/service/:namespace/:service',
    putSecurityServiceNamespaceServiceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_security/service/:namespace/:service',
    deleteSecurityServiceNamespaceServiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/user/:username/_disable',
    putSecurityUserUsernameDisableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/user/:username/_disable',
    postSecurityUserUsernameDisableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/profile/:uid/_disable',
    putSecurityProfileUidDisableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/profile/:uid/_disable',
    postSecurityProfileUidDisableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/user/:username/_enable',
    putSecurityUserUsernameEnableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/user/:username/_enable',
    postSecurityUserUsernameEnableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/profile/:uid/_enable',
    putSecurityProfileUidEnableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/profile/:uid/_enable',
    postSecurityProfileUidEnableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/enroll/kibana',
    getSecurityEnrollKibanaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/enroll/node',
    getSecurityEnrollNodeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/privilege/_builtin',
    getSecurityPrivilegeBuiltinHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/privilege',
    getSecurityPrivilegeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/privilege',
    putSecurityPrivilegeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/privilege',
    postSecurityPrivilegeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/privilege/:application',
    getSecurityPrivilegeApplicationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/role_mapping',
    getSecurityRoleMappingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/service/:namespace',
    getSecurityServiceNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/service',
    getSecurityServiceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/service/:namespace/:service/credential',
    getSecurityServiceNamespaceServiceCredentialHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/settings',
    getSecuritySettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/settings',
    putSecuritySettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/stats',
    getSecurityStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/oauth2/token',
    postSecurityOauth2TokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_security/oauth2/token',
    deleteSecurityOauth2TokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/user',
    getSecurityUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/user/_privileges',
    getSecurityUserPrivilegesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/profile/:uid',
    getSecurityProfileUidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/api_key/grant',
    postSecurityApiKeyGrantHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/user/_has_privileges',
    getSecurityUserHasPrivilegesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/user/_has_privileges',
    postSecurityUserHasPrivilegesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/user/:user/_has_privileges',
    getSecurityUserUserHasPrivilegesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/user/:user/_has_privileges',
    postSecurityUserUserHasPrivilegesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/profile/_has_privileges',
    getSecurityProfileHasPrivilegesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/profile/_has_privileges',
    postSecurityProfileHasPrivilegesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/oidc/authenticate',
    postSecurityOidcAuthenticateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/oidc/logout',
    postSecurityOidcLogoutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/oidc/prepare',
    postSecurityOidcPrepareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/_query/api_key',
    getSecurityQueryApiKeyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/_query/api_key',
    postSecurityQueryApiKeyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/_query/role',
    getSecurityQueryRoleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/_query/role',
    postSecurityQueryRoleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/_query/user',
    getSecurityQueryUserHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/_query/user',
    postSecurityQueryUserHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/saml/authenticate',
    postSecuritySamlAuthenticateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/saml/complete_logout',
    postSecuritySamlCompleteLogoutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/saml/invalidate',
    postSecuritySamlInvalidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/saml/logout',
    postSecuritySamlLogoutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/saml/prepare',
    postSecuritySamlPrepareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/saml/metadata/:realm_name',
    getSecuritySamlMetadataRealmNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_security/profile/_suggest',
    getSecurityProfileSuggestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/profile/_suggest',
    postSecurityProfileSuggestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/api_key/:id',
    putSecurityApiKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/cross_cluster/api_key/:id',
    putSecurityCrossClusterApiKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_security/profile/:uid/_data',
    putSecurityProfileUidDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_security/profile/:uid/_data',
    postSecurityProfileUidDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
