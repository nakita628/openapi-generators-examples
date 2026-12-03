import { Hono } from 'hono'
import {
  getAppidAppIdRecipeAccountlinkingUserPrimaryCheckHandler,
  getAppidAppIdRecipeAccountlinkingUserLinkCheckHandler,
  postAppidAppIdRecipeAccountlinkingUserPrimaryHandler,
  postAppidAppIdRecipeAccountlinkingUserLinkHandler,
  postAppidAppIdRecipeAccountlinkingUserUnlinkHandler,
  putAppidAppIdRecipeTotpDeviceHandler,
  postAppidAppIdRecipeTotpDeviceHandler,
  getAppidAppIdRecipeTotpDeviceListHandler,
  postAppidAppIdRecipeTotpDeviceRemoveHandler,
  postAppidAppIdTenantIdRecipeTotpVerifyHandler,
  postAppidAppIdTenantIdRecipeTotpDeviceVerifyHandler,
  getAppidAppIdRecipeUseridMapHandler,
  postAppidAppIdRecipeUseridMapHandler,
  postAppidAppIdRecipeUseridMapRemoveHandler,
  putAppidAppIdRecipeUseridExternalUserIdInfoHandler,
  postAppidAppIdTenantIdRecipeSigninupCodeCheckHandler,
  postAppidAppIdTenantIdRecipeSigninupCodeConsumeHandler,
  postAppidAppIdTenantIdRecipeSigninupCodeHandler,
  postAppidAppIdTenantIdRecipeSigninupCodeRemoveHandler,
  getAppidAppIdTenantIdRecipeSigninupCodesHandler,
  postAppidAppIdTenantIdRecipeSigninupCodesRemoveHandler,
  getAppidAppIdTenantIdRecipeUserHandler,
  putAppidAppIdTenantIdRecipeUserHandler,
  postAppidAppIdTenantIdRecipeSigninHandler,
  postAppidAppIdTenantIdRecipeSignupHandler,
  getAppidAppIdTenantIdRecipeUserHandler2,
  putAppidAppIdTenantIdRecipeUserHandler2,
  postAppidAppIdTenantIdRecipeUserPasswordResetTokenHandler,
  postAppidAppIdTenantIdRecipeUserPasswordResetHandler,
  postAppidAppIdTenantIdRecipeUserPasswordhashImportHandler,
  postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeHandler,
  postAppidAppIdTenantIdRecipeSigninupHandler,
  getAppidAppIdTenantIdRecipeUserHandler3,
  getAppidAppIdTenantIdRecipeUsersByEmailHandler,
  postAppidAppIdTenantIdRecipeUserEmailVerifyTokenHandler,
  postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveHandler,
  postAppidAppIdTenantIdRecipeUserEmailVerifyHandler,
  getAppidAppIdRecipeUserEmailVerifyHandler,
  postAppidAppIdRecipeUserEmailVerifyRemoveHandler,
  getAppidAppIdRecipeUserMetadataHandler,
  putAppidAppIdRecipeUserMetadataHandler,
  postAppidAppIdRecipeUserMetadataRemoveHandler,
  putAppidAppIdTenantIdRecipeUserRoleHandler,
  postAppidAppIdTenantIdRecipeUserRoleRemoveHandler,
  getAppidAppIdTenantIdRecipeUserRolesHandler,
  getAppidAppIdTenantIdRecipeRoleUsersHandler,
  putAppidAppIdRecipeRoleHandler,
  getAppidAppIdRecipeRolePermissionsHandler,
  postAppidAppIdRecipeRolePermissionsRemoveHandler,
  getAppidAppIdRecipePermissionRolesHandler,
  postAppidAppIdRecipeRoleRemoveHandler,
  getAppidAppIdRecipeRolesHandler,
  postAppidAppIdTenantIdRecipeSessionHandler,
  getAppidAppIdRecipeSessionHandler,
  postAppidAppIdTenantIdRecipeSessionRemoveHandler,
  postAppidAppIdRecipeSessionVerifyHandler,
  postAppidAppIdRecipeSessionRefreshHandler,
  getAppidAppIdTenantIdRecipeSessionUserHandler,
  postAppidAppIdRecipeSessionRegenerateHandler,
  getAppidAppIdRecipeSessionDataHandler,
  putAppidAppIdRecipeSessionDataHandler,
  postAppidAppIdRecipeJwtHandler,
  getAppidAppIdRecipeJwtJwksHandler,
  getAppidAppIdWellKnownJwksJsonHandler,
  getAppidAppIdTenantIdRecipeJwtDataHandler,
  putAppidAppIdTenantIdRecipeJwtDataHandler,
  putAppidAppIdRecipeDashboardUserHandler,
  postAppidAppIdRecipeDashboardUserHandler,
  deleteAppidAppIdRecipeDashboardUserHandler,
  getAppidAppIdRecipeDashboardUsersHandler,
  postAppidAppIdRecipeDashboardSessionVerifyHandler,
  deleteAppidAppIdRecipeDashboardSessionHandler,
  postAppidAppIdRecipeDashboardSigninHandler,
  getAppidAppIdRecipeDashboardUserSessionsHandler,
  getAppidAppIdApiversionHandler,
  getAppidAppIdTenantIdIndexHandler,
  getAppidAppIdTenantIdHelloHandler,
  putAppidAppIdTenantIdHelloHandler,
  postAppidAppIdTenantIdHelloHandler,
  deleteAppidAppIdTenantIdHelloHandler,
  getAppidAppIdTelemetryHandler,
  getAppidAppIdTenantIdUsersCountHandler,
  getAppidAppIdUsersCountActiveHandler,
  getAppidAppIdTenantIdUsersHandler,
  postAppidAppIdUserRemoveHandler,
  getAppidAppIdUserSearchTagsHandler,
  getAppidAppIdEeFeatureflagHandler,
  getAppidAppIdEeLicenseHandler,
  putAppidAppIdEeLicenseHandler,
  deleteAppidAppIdEeLicenseHandler,
  getAppidAppIdUserIdHandler,
  getAppidAppIdTenantIdUsersByAccountinfoHandler,
  getAppidAppIdRequestsStatsHandler,
  putAppidAppIdRecipeMultitenancyTenantHandler,
  putAppidAppIdRecipeMultitenancyTenantV2Handler,
  getAppidAppIdTenantIdRecipeMultitenancyTenantHandler,
  getAppidAppIdTenantIdRecipeMultitenancyTenantV2Handler,
  getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigHandler,
  postAppidAppIdRecipeMultitenancyTenantRemoveHandler,
  getAppidAppIdRecipeMultitenancyTenantListHandler,
  getAppidAppIdRecipeMultitenancyTenantListV2Handler,
  putAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyHandler,
  postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveHandler,
  postAppidAppIdTenantIdRecipeMultitenancyTenantUserHandler,
  postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveHandler,
  getAppidAppIdRecipeOauthClientsHandler,
  putAppidAppIdRecipeOauthClientsHandler,
  postAppidAppIdRecipeOauthClientsHandler,
  getAppidAppIdRecipeOauthClientsListHandler,
  postAppidAppIdRecipeOauthClientsRemoveHandler,
  getAppidAppIdRecipeOauthAuthRequestsConsentHandler,
  putAppidAppIdRecipeOauthAuthRequestsConsentAcceptHandler,
  putAppidAppIdRecipeOauthAuthRequestsConsentRejectHandler,
  getAppidAppIdRecipeOauthAuthRequestsLoginHandler,
  putAppidAppIdRecipeOauthAuthRequestsLoginAcceptHandler,
  putAppidAppIdRecipeOauthAuthRequestsLoginRejectHandler,
  putAppidAppIdRecipeOauthAuthRequestsLogoutAcceptHandler,
  putAppidAppIdRecipeOauthAuthRequestsLogoutRejectHandler,
  postAppidAppIdRecipeOauthSessionRevokeHandler,
  postAppidAppIdRecipeOauthTokenRevokeHandler,
  postAppidAppIdRecipeOauthTokensRevokeHandler,
  getAppidAppIdRecipeOauthAuthHandler,
  postAppidAppIdRecipeOauthTokenHandler,
  getAppidAppIdRecipeOauthSessionsLogoutHandler,
  postAppidAppIdRecipeOauthIntrospectHandler,
} from '../routes'

export const appidAppIdHandler = new Hono()
  .get(
    '/appid-<appId>/recipe/accountlinking/user/primary/check',
    getAppidAppIdRecipeAccountlinkingUserPrimaryCheckHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/accountlinking/user/link/check',
    getAppidAppIdRecipeAccountlinkingUserLinkCheckHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/primary',
    postAppidAppIdRecipeAccountlinkingUserPrimaryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/link',
    postAppidAppIdRecipeAccountlinkingUserLinkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/unlink',
    postAppidAppIdRecipeAccountlinkingUserUnlinkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/totp/device',
    putAppidAppIdRecipeTotpDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/totp/device',
    postAppidAppIdRecipeTotpDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/totp/device/list',
    getAppidAppIdRecipeTotpDeviceListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/totp/device/remove',
    postAppidAppIdRecipeTotpDeviceRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/verify',
    postAppidAppIdTenantIdRecipeTotpVerifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
    postAppidAppIdTenantIdRecipeTotpDeviceVerifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/userid/map',
    getAppidAppIdRecipeUseridMapHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/userid/map',
    postAppidAppIdRecipeUseridMapHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/userid/map/remove',
    postAppidAppIdRecipeUseridMapRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/userid/external-user-id-info',
    putAppidAppIdRecipeUseridExternalUserIdInfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
    postAppidAppIdTenantIdRecipeSigninupCodeCheckHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
    postAppidAppIdTenantIdRecipeSigninupCodeConsumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code',
    postAppidAppIdTenantIdRecipeSigninupCodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
    postAppidAppIdTenantIdRecipeSigninupCodeRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes',
    getAppidAppIdTenantIdRecipeSigninupCodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    postAppidAppIdTenantIdRecipeSigninupCodesRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    getAppidAppIdTenantIdRecipeUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    putAppidAppIdTenantIdRecipeUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signin',
    postAppidAppIdTenantIdRecipeSigninHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signup',
    postAppidAppIdTenantIdRecipeSignupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user',
    getAppidAppIdTenantIdRecipeUserHandler2(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user',
    putAppidAppIdTenantIdRecipeUserHandler2(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    postAppidAppIdTenantIdRecipeUserPasswordResetTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset',
    postAppidAppIdTenantIdRecipeUserPasswordResetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    postAppidAppIdTenantIdRecipeUserPasswordhashImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup',
    postAppidAppIdTenantIdRecipeSigninupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀',
    getAppidAppIdTenantIdRecipeUserHandler3(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/users/by-email',
    getAppidAppIdTenantIdRecipeUsersByEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    postAppidAppIdTenantIdRecipeUserEmailVerifyTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify',
    postAppidAppIdTenantIdRecipeUserEmailVerifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/user/email/verify',
    getAppidAppIdRecipeUserEmailVerifyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/user/email/verify/remove',
    postAppidAppIdRecipeUserEmailVerifyRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/user/metadata',
    getAppidAppIdRecipeUserMetadataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/user/metadata',
    putAppidAppIdRecipeUserMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/user/metadata/remove',
    postAppidAppIdRecipeUserMetadataRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user/role',
    putAppidAppIdTenantIdRecipeUserRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/role/remove',
    postAppidAppIdTenantIdRecipeUserRoleRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user/roles',
    getAppidAppIdTenantIdRecipeUserRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/role/users',
    getAppidAppIdTenantIdRecipeRoleUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/role',
    putAppidAppIdRecipeRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/role/permissions',
    getAppidAppIdRecipeRolePermissionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/role/permissions/remove',
    postAppidAppIdRecipeRolePermissionsRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/permission/roles',
    getAppidAppIdRecipePermissionRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/role/remove',
    postAppidAppIdRecipeRoleRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/roles',
    getAppidAppIdRecipeRolesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session',
    postAppidAppIdTenantIdRecipeSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/session',
    getAppidAppIdRecipeSessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session/remove',
    postAppidAppIdTenantIdRecipeSessionRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/session/verify',
    postAppidAppIdRecipeSessionVerifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/session/refresh',
    postAppidAppIdRecipeSessionRefreshHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/session/user',
    getAppidAppIdTenantIdRecipeSessionUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/session/regenerate',
    postAppidAppIdRecipeSessionRegenerateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/session/data',
    getAppidAppIdRecipeSessionDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/session/data',
    putAppidAppIdRecipeSessionDataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/jwt',
    postAppidAppIdRecipeJwtHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/jwt/jwks',
    getAppidAppIdRecipeJwtJwksHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/.well-known/jwks.json',
    getAppidAppIdWellKnownJwksJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    getAppidAppIdTenantIdRecipeJwtDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    putAppidAppIdTenantIdRecipeJwtDataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/dashboard/user',
    putAppidAppIdRecipeDashboardUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/dashboard/user',
    postAppidAppIdRecipeDashboardUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/user',
    deleteAppidAppIdRecipeDashboardUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/dashboard/users',
    getAppidAppIdRecipeDashboardUsersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/dashboard/session/verify',
    postAppidAppIdRecipeDashboardSessionVerifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/session',
    deleteAppidAppIdRecipeDashboardSessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/dashboard/signin',
    postAppidAppIdRecipeDashboardSigninHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/dashboard/user/sessions',
    getAppidAppIdRecipeDashboardUserSessionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/apiversion',
    getAppidAppIdApiversionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/',
    getAppidAppIdTenantIdIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/hello',
    getAppidAppIdTenantIdHelloHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/<tenantId>/hello',
    putAppidAppIdTenantIdHelloHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/hello',
    postAppidAppIdTenantIdHelloHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/appid-<appId>/<tenantId>/hello',
    deleteAppidAppIdTenantIdHelloHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/telemetry',
    getAppidAppIdTelemetryHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/users/count',
    getAppidAppIdTenantIdUsersCountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/users/count/active',
    getAppidAppIdUsersCountActiveHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/users',
    getAppidAppIdTenantIdUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/user/remove',
    postAppidAppIdUserRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/user/search/tags',
    getAppidAppIdUserSearchTagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/ee/featureflag',
    getAppidAppIdEeFeatureflagHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/ee/license',
    getAppidAppIdEeLicenseHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/ee/license',
    putAppidAppIdEeLicenseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/appid-<appId>/ee/license',
    deleteAppidAppIdEeLicenseHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/user/id',
    getAppidAppIdUserIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/users/by-accountinfo',
    getAppidAppIdTenantIdUsersByAccountinfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/requests/stats',
    getAppidAppIdRequestsStatsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant',
    putAppidAppIdRecipeMultitenancyTenantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant/v2',
    putAppidAppIdRecipeMultitenancyTenantV2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant',
    getAppidAppIdTenantIdRecipeMultitenancyTenantHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
    getAppidAppIdTenantIdRecipeMultitenancyTenantV2Handler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
    getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/multitenancy/tenant/remove',
    postAppidAppIdRecipeMultitenancyTenantRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list',
    getAppidAppIdRecipeMultitenancyTenantListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
    getAppidAppIdRecipeMultitenancyTenantListV2Handler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    putAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    postAppidAppIdTenantIdRecipeMultitenancyTenantUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients',
    getAppidAppIdRecipeOauthClientsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/oauth/clients',
    putAppidAppIdRecipeOauthClientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients',
    postAppidAppIdRecipeOauthClientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients/list',
    getAppidAppIdRecipeOauthClientsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients/remove',
    postAppidAppIdRecipeOauthClientsRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/consent',
    getAppidAppIdRecipeOauthAuthRequestsConsentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    putAppidAppIdRecipeOauthAuthRequestsConsentAcceptHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    putAppidAppIdRecipeOauthAuthRequestsConsentRejectHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/login',
    getAppidAppIdRecipeOauthAuthRequestsLoginHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
    putAppidAppIdRecipeOauthAuthRequestsLoginAcceptHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
    putAppidAppIdRecipeOauthAuthRequestsLoginRejectHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    putAppidAppIdRecipeOauthAuthRequestsLogoutAcceptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    putAppidAppIdRecipeOauthAuthRequestsLogoutRejectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/oauth/session/revoke',
    postAppidAppIdRecipeOauthSessionRevokeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/oauth/token/revoke',
    postAppidAppIdRecipeOauthTokenRevokeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/oauth/tokens/revoke',
    postAppidAppIdRecipeOauthTokensRevokeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth',
    getAppidAppIdRecipeOauthAuthHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/oauth/token',
    postAppidAppIdRecipeOauthTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appid-<appId>/recipe/oauth/sessions/logout',
    getAppidAppIdRecipeOauthSessionsLogoutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appid-<appId>/recipe/oauth/introspect',
    postAppidAppIdRecipeOauthIntrospectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
