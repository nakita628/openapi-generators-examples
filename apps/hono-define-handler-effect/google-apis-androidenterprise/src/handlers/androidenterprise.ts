import { Hono } from 'hono'
import {
  getAndroidenterpriseV1EnterprisesHandler,
  postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetHandler,
  postAndroidenterpriseV1EnterprisesCompleteSignupHandler,
  postAndroidenterpriseV1EnterprisesEnrollHandler,
  postAndroidenterpriseV1EnterprisesPullNotificationSetHandler,
  postAndroidenterpriseV1EnterprisesSignupUrlHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdAccountHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler,
  postAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler,
  getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler,
  putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler,
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler,
  getAndroidenterpriseV1PermissionsPermissionIdHandler,
} from '../routes'

export const androidenterpriseHandler = new Hono()
  .get(
    '/androidenterprise/v1/enterprises',
    getAndroidenterpriseV1EnterprisesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidenterprise/v1/enterprises/acknowledgeNotificationSet',
    postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidenterprise/v1/enterprises/completeSignup',
    postAndroidenterpriseV1EnterprisesCompleteSignupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidenterprise/v1/enterprises/enroll',
    postAndroidenterpriseV1EnterprisesEnrollHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidenterprise/v1/enterprises/pullNotificationSet',
    postAndroidenterpriseV1EnterprisesPullNotificationSetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidenterprise/v1/enterprises/signupUrl',
    postAndroidenterpriseV1EnterprisesSignupUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/account',
    putAndroidenterpriseV1EnterprisesEnterpriseIdAccountHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/createEnrollmentToken',
    postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/createWebToken',
    postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses',
    getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses/:groupLicenseId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses/:groupLicenseId/users',
    getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products',
    getAndroidenterpriseV1EnterprisesEnterpriseIdProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/appRestrictionsSchema',
    getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/approve',
    postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/generateApprovalUrl',
    postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/managedConfigurationsSettings',
    getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/permissions',
    getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/unapprove',
    postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/sendTestPushNotification',
    postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccount',
    getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys',
    getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys',
    postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys/:keyId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout',
    getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout',
    putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages',
    getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages',
    postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters',
    getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters',
    postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/unenroll',
    postAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/users',
    postAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/authenticationToken',
    postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/availableProductSet',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/availableProductSet',
    putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/deviceAccess',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/forceReportUpload',
    postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/state',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/state',
    putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps',
    getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps',
    postAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidenterprise/v1/permissions/:permissionId',
    getAndroidenterpriseV1PermissionsPermissionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
