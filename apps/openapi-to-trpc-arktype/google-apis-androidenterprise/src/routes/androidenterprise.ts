import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdministratorSchema,
  AdministratorWebTokenSchema,
  AdministratorWebTokenSpecManagedConfigurationsSchema,
  AdministratorWebTokenSpecPlaySearchSchema,
  AdministratorWebTokenSpecPrivateAppsSchema,
  AdministratorWebTokenSpecStoreBuilderSchema,
  AdministratorWebTokenSpecWebAppsSchema,
  AdministratorWebTokenSpecZeroTouchSchema,
  AppRestrictionsSchemaSchema,
  ApprovalUrlInfoSchema,
  AuthenticationTokenSchema,
  ConfigurationVariablesSchema,
  CreateEnrollmentTokenResponseSchema,
  DeviceReportSchema,
  DeviceSchema,
  DeviceStateSchema,
  DevicesListResponseSchema,
  EnterpriseAccountSchema,
  EnterpriseSchema,
  EnterprisesListResponseSchema,
  EnterprisesSendTestPushNotificationResponseSchema,
  EntitlementSchema,
  EntitlementsListResponseSchema,
  GoogleAuthenticationSettingsSchema,
  GroupLicenseSchema,
  GroupLicenseUsersListResponseSchema,
  GroupLicensesListResponseSchema,
  InstallSchema,
  InstallsListResponseSchema,
  LocalizedTextSchema,
  ManagedConfigurationSchema,
  ManagedConfigurationsForDeviceListResponseSchema,
  ManagedConfigurationsForUserListResponseSchema,
  ManagedConfigurationsSettingsListResponseSchema,
  ManagedPropertySchema,
  NotificationSetSchema,
  PermissionSchema,
  PolicySchema,
  ProductPermissionsSchema,
  ProductSchema,
  ProductSetSchema,
  ProductVisibilitySchema,
  ProductsGenerateApprovalUrlResponseSchema,
  ProductsListResponseSchema,
  ServiceAccountKeySchema,
  ServiceAccountKeysListResponseSchema,
  ServiceAccountSchema,
  SignupInfoSchema,
  StoreClusterSchema,
  StoreLayoutClustersListResponseSchema,
  StoreLayoutPagesListResponseSchema,
  StoreLayoutSchema,
  StorePageSchema,
  UserSchema,
  UsersListResponseSchema,
  WebAppIconSchema,
  WebAppSchema,
  WebAppsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const androidenterpriseRouter = t.router({
  getAndroidenterpriseV1Enterprises: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        domain: 'string',
      }),
    )
    .output(EnterprisesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'notificationSetId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesCompleteSignup: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'completionToken?': 'string',
        'enterpriseToken?': 'string',
      }),
    )
    .output(EnterpriseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnroll: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        token: 'string',
        'administrator?': type(AdministratorSchema)
          .array()
          .describe(
            'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
          ),
        'googleAuthenticationSettings?': GoogleAuthenticationSettingsSchema.describe(
          'Output only. Settings for Google-provided user authentication.',
        ),
        'id?': type('string').describe('The unique ID for the enterprise.'),
        'name?': type('string').describe(
          'The name of the enterprise, for example, "Example, Inc".',
        ),
        'primaryDomain?': type('string').describe(
          'The enterprise\'s primary domain, such as "example.com".',
        ),
      }),
    )
    .output(EnterpriseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesPullNotificationSet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'requestMode?': "'waitForNotifications' | 'returnImmediately'",
      }),
    )
    .output(NotificationSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesSignupUrl: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'callbackUrl?': 'string',
      }),
    )
    .output(SignupInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
      }),
    )
    .output(EnterpriseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdAccount: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'accountEmail?': type('string').describe('The email address of the service account.'),
      }),
    )
    .output(EnterpriseAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentToken: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'deviceType?': "'unknown' | 'dedicatedDevice' | 'knowledgeWorker'",
      }),
    )
    .output(CreateEnrollmentTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebToken: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'managedConfigurations?': AdministratorWebTokenSpecManagedConfigurationsSchema.describe(
          'Options for displaying the Managed Configuration page.',
        ),
        'parent?': type('string').describe(
          'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
        ),
        'permission?': type("'unknown' | 'approveApps' | 'manageMcm'")
          .array()
          .describe('Deprecated. Use PlaySearch.approveApps.'),
        'playSearch?': AdministratorWebTokenSpecPlaySearchSchema.describe(
          'Options for displaying the managed Play Search apps page.',
        ),
        'privateApps?': AdministratorWebTokenSpecPrivateAppsSchema.describe(
          'Options for displaying the Private Apps page.',
        ),
        'storeBuilder?': AdministratorWebTokenSpecStoreBuilderSchema.describe(
          'Options for displaying the Organize apps page.',
        ),
        'webApps?': AdministratorWebTokenSpecWebAppsSchema.describe(
          'Options for displaying the Web Apps page.',
        ),
        'zeroTouch?': AdministratorWebTokenSpecZeroTouchSchema.describe(
          'Options for displaying the Zero Touch page.',
        ),
      }),
    )
    .output(AdministratorWebTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicenses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
      }),
    )
    .output(GroupLicensesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        groupLicenseId: 'string',
      }),
    )
    .output(GroupLicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        groupLicenseId: 'string',
      }),
    )
    .output(GroupLicenseUsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProducts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'approved?': 'boolean',
        'language?': 'string',
        'maxResults?': 'number.integer',
        'query?': 'string',
        'token?': 'string',
      }),
    )
    .output(ProductsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        productId: 'string',
        'language?': 'string',
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchema: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        productId: 'string',
        'language?': 'string',
      }),
    )
    .output(AppRestrictionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApprove: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        productId: 'string',
        'approvalUrlInfo?': ApprovalUrlInfoSchema.describe(
          "The approval URL that was shown to the user. Only the permissions shown to the user with that URL will be accepted, which may not be the product's entire set of permissions. For example, the URL may only display new permissions from an update after the product was approved, or not include new permissions if the product was updated since the URL was generated.",
        ),
        'approvedPermissions?': type("'currentPermissionsOnly' | 'allPermissions'").describe(
          'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrl: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        productId: 'string',
        'languageCode?': 'string',
      }),
    )
    .output(ProductsGenerateApprovalUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettings:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          productId: 'string',
        }),
      )
      .output(ManagedConfigurationsSettingsListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        productId: 'string',
      }),
    )
    .output(ProductPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapprove: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        productId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotification: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
      }),
    )
    .output(EnterprisesSendTestPushNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccount: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'keyType?': "'googleCredentials' | 'pkcs12'",
      }),
    )
    .output(ServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
      }),
    )
    .output(ServiceAccountKeysListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'data?': type('string').describe(
          'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
        ),
        'id?': type('string').describe(
          'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
        ),
        'publicData?': type('string').describe(
          'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
        ),
        'type?': type("'googleCredentials' | 'pkcs12'").describe(
          'The file format of the generated key data.',
        ),
      }),
    )
    .output(ServiceAccountKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        keyId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
      }),
    )
    .output(StoreLayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'homepageId?': type('string').describe(
          'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
        ),
        'storeLayoutType?': type("'unknown' | 'basic' | 'custom'").describe(
          'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
        ),
      }),
    )
    .output(StoreLayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
      }),
    )
    .output(StoreLayoutPagesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'id?': type('string').describe(
          'Unique ID of this page. Assigned by the server. Immutable once assigned.',
        ),
        'link?': type('string[]').describe(
          "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
        ),
        'name?': type(LocalizedTextSchema)
          .array()
          .describe(
            'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          ),
      }),
    )
    .output(StorePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        pageId: 'string',
      }),
    )
    .output(StorePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        pageId: 'string',
        'id?': type('string').describe(
          'Unique ID of this page. Assigned by the server. Immutable once assigned.',
        ),
        'link?': type('string[]').describe(
          "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
        ),
        'name?': type(LocalizedTextSchema)
          .array()
          .describe(
            'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          ),
      }),
    )
    .output(StorePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        pageId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        pageId: 'string',
      }),
    )
    .output(StoreLayoutClustersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        pageId: 'string',
        'id?': type('string').describe(
          'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
        ),
        'name?': type(LocalizedTextSchema)
          .array()
          .describe(
            'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          ),
        'orderInPage?': type('string').describe(
          "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
        ),
        'productId?': type('string[]').describe(
          'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
        ),
      }),
    )
    .output(StoreClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        pageId: 'string',
        clusterId: 'string',
      }),
    )
    .output(StoreClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        pageId: 'string',
        clusterId: 'string',
        'id?': type('string').describe(
          'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
        ),
        'name?': type(LocalizedTextSchema)
          .array()
          .describe(
            'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          ),
        'orderInPage?': type('string').describe(
          "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
        ),
        'productId?': type('string[]').describe(
          'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
        ),
      }),
    )
    .output(StoreClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          pageId: 'string',
          clusterId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdUnenroll: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        email: 'string',
      }),
    )
    .output(UsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'accountIdentifier?': type('string').describe(
          'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
        ),
        'accountType?': type("'deviceAccount' | 'userAccount'").describe(
          'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
        ),
        'displayName?': type('string').describe(
          'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
        ),
        'id?': type('string').describe('The unique ID for the user.'),
        'managementType?': type("'googleManaged' | 'emmManaged'").describe(
          'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
        ),
        'primaryEmail?': type('string').describe(
          'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        'accountIdentifier?': type('string').describe(
          'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
        ),
        'accountType?': type("'deviceAccount' | 'userAccount'").describe(
          'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
        ),
        'displayName?': type('string').describe(
          'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
        ),
        'id?': type('string').describe('The unique ID for the user.'),
        'managementType?': type("'googleManaged' | 'emmManaged'").describe(
          'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
        ),
        'primaryEmail?': type('string').describe(
          'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationToken: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
      }),
    )
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
      }),
    )
    .output(ProductSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        'productId?': type('string[]').describe(
          'The list of product IDs making up the set of products.',
        ),
        'productSetBehavior?': type(
          "'unknown' | 'whitelist' | 'includeAll' | 'allApproved'",
        ).describe(
          'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
        ),
        'productVisibility?': type(ProductVisibilitySchema)
          .array()
          .describe(
            "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
          ),
      }),
    )
    .output(ProductSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccess: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevices: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
      }),
    )
    .output(DevicesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
        'updateMask?': 'string',
        'androidId?': type('string').describe(
          'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
        ),
        'device?': type('string').describe(
          'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
        ),
        'latestBuildFingerprint?': type('string').describe(
          'The build fingerprint of the device if known.',
        ),
        'maker?': type('string').describe(
          'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
        ),
        'managementType?': type(
          "'managedDevice' | 'managedProfile' | 'containerApp' | 'unmanagedProfile'",
        ).describe(
          'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
        ),
        'model?': type('string').describe(
          'The model name of the device. This comes from android.os.Build.MODEL.',
        ),
        'policy?': PolicySchema.describe('The policy enforced on the device.'),
        'product?': type('string').describe(
          'The product name of the device. This comes from android.os.Build.PRODUCT.',
        ),
        'report?': DeviceReportSchema.describe(
          'The device report updated with the latest app states.',
        ),
        'retailBrand?': type('string').describe(
          'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
        ),
        'sdkVersion?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('API compatibility version.'),
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUpload:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          deviceId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstalls: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
      }),
    )
    .output(InstallsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          deviceId: 'string',
          installId: 'string',
        }),
      )
      .output(InstallSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          deviceId: 'string',
          installId: 'string',
          'installState?': type("'installed' | 'installPending'").describe(
            'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
          ),
          'productId?': type('string').describe(
            'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
          ),
          'versionCode?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
          ),
        }),
      )
      .output(InstallSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          deviceId: 'string',
          installId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDevice:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          deviceId: 'string',
        }),
      )
      .output(ManagedConfigurationsForDeviceListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          deviceId: 'string',
          managedConfigurationForDeviceId: 'string',
        }),
      )
      .output(ManagedConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          deviceId: 'string',
          managedConfigurationForDeviceId: 'string',
          'configurationVariables?': ConfigurationVariablesSchema.describe(
            'Contains the ID of the managed configuration profile and the set of configuration variables (if any) defined for the user.',
          ),
          'kind?': type('string').describe('Deprecated.'),
          'managedProperty?': type(ManagedPropertySchema)
            .array()
            .describe('The set of managed properties for this configuration.'),
          'productId?': type('string').describe(
            'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
          ),
        }),
      )
      .output(ManagedConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          deviceId: 'string',
          managedConfigurationForDeviceId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
      }),
    )
    .output(DeviceStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
        'accountState?': type("'enabled' | 'disabled'").describe(
          'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
        ),
      }),
    )
    .output(DeviceStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlements: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
      }),
    )
    .output(EntitlementsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        entitlementId: 'string',
      }),
    )
    .output(EntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        entitlementId: 'string',
        'install?': 'boolean',
        'productId?': type('string').describe(
          'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
        ),
        'reason?': type("'free' | 'groupLicense' | 'userPurchase'").describe(
          'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
        ),
      }),
    )
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
        entitlementId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUser: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        userId: 'string',
      }),
    )
    .output(ManagedConfigurationsForUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          managedConfigurationForUserId: 'string',
        }),
      )
      .output(ManagedConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          managedConfigurationForUserId: 'string',
          'configurationVariables?': ConfigurationVariablesSchema.describe(
            'Contains the ID of the managed configuration profile and the set of configuration variables (if any) defined for the user.',
          ),
          'kind?': type('string').describe('Deprecated.'),
          'managedProperty?': type(ManagedPropertySchema)
            .array()
            .describe('The set of managed properties for this configuration.'),
          'productId?': type('string').describe(
            'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
          ),
        }),
      )
      .output(ManagedConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          enterpriseId: 'string',
          userId: 'string',
          managedConfigurationForUserId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdWebApps: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
      }),
    )
    .output(WebAppsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdWebApps: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        'displayMode?': type(
          "'displayModeUnspecified' | 'minimalUi' | 'standalone' | 'fullScreen'",
        ).describe(
          'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
        ),
        'icons?': type(WebAppIconSchema)
          .array()
          .describe(
            'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
          ),
        'isPublished?': type('boolean').describe(
          'A flag whether the app has been published to the Play store yet.',
        ),
        'startUrl?': type('string').describe(
          'The start URL, i.e. the URL that should load when the user opens the application.',
        ),
        'title?': type('string').describe(
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
        ),
        'versionCode?': type('string').describe(
          'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
        ),
        'webAppId?': type('string').describe(
          'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
        ),
      }),
    )
    .output(WebAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        webAppId: 'string',
      }),
    )
    .output(WebAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        webAppId: 'string',
        'displayMode?': type(
          "'displayModeUnspecified' | 'minimalUi' | 'standalone' | 'fullScreen'",
        ).describe(
          'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
        ),
        'icons?': type(WebAppIconSchema)
          .array()
          .describe(
            'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
          ),
        'isPublished?': type('boolean').describe(
          'A flag whether the app has been published to the Play store yet.',
        ),
        'startUrl?': type('string').describe(
          'The start URL, i.e. the URL that should load when the user opens the application.',
        ),
        'title?': type('string').describe(
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
        ),
        'versionCode?': type('string').describe(
          'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
        ),
      }),
    )
    .output(WebAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        enterpriseId: 'string',
        webAppId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1PermissionsPermissionId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        permissionId: 'string',
        'language?': 'string',
      }),
    )
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
