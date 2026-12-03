import { Hono } from 'hono'
import {
  getCoreApplicationEntitlementsIndexHandler,
  postCoreApplicationEntitlementsIndexHandler,
  getCoreApplicationEntitlementsPbmUuidIndexHandler,
  putCoreApplicationEntitlementsPbmUuidIndexHandler,
  deleteCoreApplicationEntitlementsPbmUuidIndexHandler,
  patchCoreApplicationEntitlementsPbmUuidIndexHandler,
  getCoreApplicationEntitlementsPbmUuidUsedByIndexHandler,
  getCoreApplicationEntitlementsRequestableIndexHandler,
  getCoreApplicationsIndexHandler,
  postCoreApplicationsIndexHandler,
  getCoreApplicationsSlugIndexHandler,
  putCoreApplicationsSlugIndexHandler,
  deleteCoreApplicationsSlugIndexHandler,
  patchCoreApplicationsSlugIndexHandler,
  getCoreApplicationsSlugCheckAccessIndexHandler,
  getCoreApplicationsSlugUsedByIndexHandler,
  getCoreApplicationsAccessibleIndexHandler,
  getCoreApplicationsRequestableIndexHandler,
  getCoreAuthenticatedSessionsIndexHandler,
  getCoreAuthenticatedSessionsUuidIndexHandler,
  deleteCoreAuthenticatedSessionsUuidIndexHandler,
  getCoreAuthenticatedSessionsUuidUsedByIndexHandler,
  deleteCoreAuthenticatedSessionsBulkDeleteIndexHandler,
  getCoreBrandsIndexHandler,
  postCoreBrandsIndexHandler,
  getCoreBrandsBrandUuidIndexHandler,
  putCoreBrandsBrandUuidIndexHandler,
  deleteCoreBrandsBrandUuidIndexHandler,
  patchCoreBrandsBrandUuidIndexHandler,
  getCoreBrandsBrandUuidUsedByIndexHandler,
  getCoreBrandsCurrentIndexHandler,
  getCoreGroupsIndexHandler,
  postCoreGroupsIndexHandler,
  getCoreGroupsGroupUuidIndexHandler,
  putCoreGroupsGroupUuidIndexHandler,
  deleteCoreGroupsGroupUuidIndexHandler,
  patchCoreGroupsGroupUuidIndexHandler,
  postCoreGroupsGroupUuidAddUserIndexHandler,
  postCoreGroupsGroupUuidRemoveUserIndexHandler,
  getCoreGroupsGroupUuidUsedByIndexHandler,
  getCoreObjectAttributesIndexHandler,
  postCoreObjectAttributesIndexHandler,
  getCoreObjectAttributesAttributeIdIndexHandler,
  putCoreObjectAttributesAttributeIdIndexHandler,
  deleteCoreObjectAttributesAttributeIdIndexHandler,
  patchCoreObjectAttributesAttributeIdIndexHandler,
  getCoreTokensIndexHandler,
  postCoreTokensIndexHandler,
  getCoreTokensIdentifierIndexHandler,
  putCoreTokensIdentifierIndexHandler,
  deleteCoreTokensIdentifierIndexHandler,
  patchCoreTokensIdentifierIndexHandler,
  postCoreTokensIdentifierSetKeyIndexHandler,
  getCoreTokensIdentifierUsedByIndexHandler,
  getCoreTokensIdentifierViewKeyIndexHandler,
  putCoreTransactionalApplicationsIndexHandler,
  getCoreUserConsentIndexHandler,
  getCoreUserConsentIdIndexHandler,
  deleteCoreUserConsentIdIndexHandler,
  getCoreUserConsentIdUsedByIndexHandler,
  getCoreUsersIndexHandler,
  postCoreUsersIndexHandler,
  getCoreUsersIdIndexHandler,
  putCoreUsersIdIndexHandler,
  deleteCoreUsersIdIndexHandler,
  patchCoreUsersIdIndexHandler,
  postCoreUsersIdImpersonateIndexHandler,
  postCoreUsersIdRecoveryIndexHandler,
  postCoreUsersIdRecoveryEmailIndexHandler,
  postCoreUsersIdSetPasswordIndexHandler,
  postCoreUsersIdSetPasswordHashIndexHandler,
  getCoreUsersIdUsedByIndexHandler,
  postCoreUsersAccountLockdownIndexHandler,
  postCoreUsersExportIndexHandler,
  getCoreUsersImpersonateEndIndexHandler,
  getCoreUsersMeIndexHandler,
  getCoreUsersPathsIndexHandler,
  postCoreUsersServiceAccountIndexHandler,
  postCoreUsersSwitchIndexHandler,
} from '../routes'

export const coreHandler = new Hono()
  .get(
    '/core/application_entitlements/',
    getCoreApplicationEntitlementsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/application_entitlements/',
    postCoreApplicationEntitlementsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/',
    getCoreApplicationEntitlementsPbmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/core/application_entitlements/:pbm_uuid/',
    putCoreApplicationEntitlementsPbmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/application_entitlements/:pbm_uuid/',
    deleteCoreApplicationEntitlementsPbmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/core/application_entitlements/:pbm_uuid/',
    patchCoreApplicationEntitlementsPbmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/used_by/',
    getCoreApplicationEntitlementsPbmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/application_entitlements/requestable/',
    getCoreApplicationEntitlementsRequestableIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/applications/',
    getCoreApplicationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/applications/',
    postCoreApplicationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/applications/:slug/',
    getCoreApplicationsSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/core/applications/:slug/',
    putCoreApplicationsSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/applications/:slug/',
    deleteCoreApplicationsSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/core/applications/:slug/',
    patchCoreApplicationsSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/applications/:slug/check_access/',
    getCoreApplicationsSlugCheckAccessIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/applications/:slug/used_by/',
    getCoreApplicationsSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/applications/@accessible/',
    getCoreApplicationsAccessibleIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/applications/requestable/',
    getCoreApplicationsRequestableIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/authenticated_sessions/',
    getCoreAuthenticatedSessionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/authenticated_sessions/:uuid/',
    getCoreAuthenticatedSessionsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/authenticated_sessions/:uuid/',
    deleteCoreAuthenticatedSessionsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/authenticated_sessions/:uuid/used_by/',
    getCoreAuthenticatedSessionsUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/authenticated_sessions/bulk_delete/',
    deleteCoreAuthenticatedSessionsBulkDeleteIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/brands/',
    getCoreBrandsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/brands/',
    postCoreBrandsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/brands/:brand_uuid/',
    getCoreBrandsBrandUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/core/brands/:brand_uuid/',
    putCoreBrandsBrandUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/brands/:brand_uuid/',
    deleteCoreBrandsBrandUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/core/brands/:brand_uuid/',
    patchCoreBrandsBrandUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/brands/:brand_uuid/used_by/',
    getCoreBrandsBrandUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/brands/current/',
    getCoreBrandsCurrentIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/groups/',
    getCoreGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/groups/',
    postCoreGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/groups/:group_uuid/',
    getCoreGroupsGroupUuidIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/core/groups/:group_uuid/',
    putCoreGroupsGroupUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/groups/:group_uuid/',
    deleteCoreGroupsGroupUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/core/groups/:group_uuid/',
    patchCoreGroupsGroupUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/groups/:group_uuid/add_user/',
    postCoreGroupsGroupUuidAddUserIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/groups/:group_uuid/remove_user/',
    postCoreGroupsGroupUuidRemoveUserIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/groups/:group_uuid/used_by/',
    getCoreGroupsGroupUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/object_attributes/',
    getCoreObjectAttributesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/object_attributes/',
    postCoreObjectAttributesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/object_attributes/:attribute_id/',
    getCoreObjectAttributesAttributeIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/core/object_attributes/:attribute_id/',
    putCoreObjectAttributesAttributeIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/object_attributes/:attribute_id/',
    deleteCoreObjectAttributesAttributeIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/core/object_attributes/:attribute_id/',
    patchCoreObjectAttributesAttributeIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/tokens/',
    getCoreTokensIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/tokens/',
    postCoreTokensIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/tokens/:identifier/',
    getCoreTokensIdentifierIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/core/tokens/:identifier/',
    putCoreTokensIdentifierIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/tokens/:identifier/',
    deleteCoreTokensIdentifierIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/core/tokens/:identifier/',
    patchCoreTokensIdentifierIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/tokens/:identifier/set_key/',
    postCoreTokensIdentifierSetKeyIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/tokens/:identifier/used_by/',
    getCoreTokensIdentifierUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/tokens/:identifier/view_key/',
    getCoreTokensIdentifierViewKeyIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/core/transactional/applications/',
    putCoreTransactionalApplicationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/user_consent/',
    getCoreUserConsentIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/user_consent/:id/',
    getCoreUserConsentIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/user_consent/:id/',
    deleteCoreUserConsentIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/user_consent/:id/used_by/',
    getCoreUserConsentIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/users/',
    getCoreUsersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/',
    postCoreUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/users/:id/',
    getCoreUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/core/users/:id/',
    putCoreUsersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core/users/:id/',
    deleteCoreUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/core/users/:id/',
    patchCoreUsersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/:id/impersonate/',
    postCoreUsersIdImpersonateIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/:id/recovery/',
    postCoreUsersIdRecoveryIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/:id/recovery_email/',
    postCoreUsersIdRecoveryEmailIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/:id/set_password/',
    postCoreUsersIdSetPasswordIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/:id/set_password_hash/',
    postCoreUsersIdSetPasswordHashIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/users/:id/used_by/',
    getCoreUsersIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/account_lockdown/',
    postCoreUsersAccountLockdownIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/export/',
    postCoreUsersExportIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/users/impersonate_end/',
    getCoreUsersImpersonateEndIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/users/me/',
    getCoreUsersMeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core/users/paths/',
    getCoreUsersPathsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/service_account/',
    postCoreUsersServiceAccountIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core/users/switch/',
    postCoreUsersSwitchIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
