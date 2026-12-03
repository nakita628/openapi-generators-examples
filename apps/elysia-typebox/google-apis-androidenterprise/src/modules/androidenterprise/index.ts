import { Elysia, t } from 'elysia'
import {
  AdministratorSchema,
  AdministratorWebTokenSchema,
  AdministratorWebTokenSpecSchema,
  AdministratorWebTokenSpecManagedConfigurationsSchema,
  AdministratorWebTokenSpecPlaySearchSchema,
  AdministratorWebTokenSpecPrivateAppsSchema,
  AdministratorWebTokenSpecStoreBuilderSchema,
  AdministratorWebTokenSpecWebAppsSchema,
  AdministratorWebTokenSpecZeroTouchSchema,
  AppRestrictionsSchemaSchema,
  AppRestrictionsSchemaChangeEventSchema,
  AppRestrictionsSchemaRestrictionSchema,
  AppRestrictionsSchemaRestrictionRestrictionValueSchema,
  AppStateSchema,
  AppUpdateEventSchema,
  AppVersionSchema,
  ApprovalUrlInfoSchema,
  AuthenticationTokenSchema,
  AutoInstallConstraintSchema,
  AutoInstallPolicySchema,
  ConfigurationVariablesSchema,
  CreateEnrollmentTokenResponseSchema,
  DeviceSchema,
  DeviceReportSchema,
  DeviceReportUpdateEventSchema,
  DeviceStateSchema,
  DevicesListResponseSchema,
  EnterpriseSchema,
  EnterpriseAccountSchema,
  EnterpriseAuthenticationAppLinkConfigSchema,
  EnterprisesListResponseSchema,
  EnterprisesSendTestPushNotificationResponseSchema,
  EntitlementSchema,
  EntitlementsListResponseSchema,
  GoogleAuthenticationSettingsSchema,
  GroupLicenseSchema,
  GroupLicenseUsersListResponseSchema,
  GroupLicensesListResponseSchema,
  InstallSchema,
  InstallFailureEventSchema,
  InstallsListResponseSchema,
  KeyedAppStateSchema,
  LocalizedTextSchema,
  MaintenanceWindowSchema,
  ManagedConfigurationSchema,
  ManagedConfigurationsForDeviceListResponseSchema,
  ManagedConfigurationsForUserListResponseSchema,
  ManagedConfigurationsSettingsSchema,
  ManagedConfigurationsSettingsListResponseSchema,
  ManagedPropertySchema,
  ManagedPropertyBundleSchema,
  NewDeviceEventSchema,
  NewPermissionsEventSchema,
  NotificationSchema,
  NotificationSetSchema,
  PageInfoSchema,
  PermissionSchema,
  PolicySchema,
  ProductSchema,
  ProductApprovalEventSchema,
  ProductAvailabilityChangeEventSchema,
  ProductPermissionSchema,
  ProductPermissionsSchema,
  ProductPolicySchema,
  ProductSetSchema,
  ProductSigningCertificateSchema,
  ProductVisibilitySchema,
  ProductsApproveRequestSchema,
  ProductsGenerateApprovalUrlResponseSchema,
  ProductsListResponseSchema,
  ServiceAccountSchema,
  ServiceAccountKeySchema,
  ServiceAccountKeysListResponseSchema,
  SignupInfoSchema,
  StoreClusterSchema,
  StoreLayoutSchema,
  StoreLayoutClustersListResponseSchema,
  StoreLayoutPagesListResponseSchema,
  StorePageSchema,
  TokenPaginationSchema,
  TrackInfoSchema,
  UserSchema,
  UsersListResponseSchema,
  VariableSetSchema,
  WebAppSchema,
  WebAppIconSchema,
  WebAppsListResponseSchema,
} from '../../components/schemas'
import { AndroidenterpriseModel } from './model'

export const androidenterprise = new Elysia()
  .model({
    Administrator: AdministratorSchema,
    AdministratorWebToken: AdministratorWebTokenSchema,
    AdministratorWebTokenSpec: AdministratorWebTokenSpecSchema,
    AdministratorWebTokenSpecManagedConfigurations:
      AdministratorWebTokenSpecManagedConfigurationsSchema,
    AdministratorWebTokenSpecPlaySearch: AdministratorWebTokenSpecPlaySearchSchema,
    AdministratorWebTokenSpecPrivateApps: AdministratorWebTokenSpecPrivateAppsSchema,
    AdministratorWebTokenSpecStoreBuilder: AdministratorWebTokenSpecStoreBuilderSchema,
    AdministratorWebTokenSpecWebApps: AdministratorWebTokenSpecWebAppsSchema,
    AdministratorWebTokenSpecZeroTouch: AdministratorWebTokenSpecZeroTouchSchema,
    AppRestrictionsSchema: AppRestrictionsSchemaSchema,
    AppRestrictionsSchemaChangeEvent: AppRestrictionsSchemaChangeEventSchema,
    AppRestrictionsSchemaRestriction: AppRestrictionsSchemaRestrictionSchema,
    AppRestrictionsSchemaRestrictionRestrictionValue:
      AppRestrictionsSchemaRestrictionRestrictionValueSchema,
    AppState: AppStateSchema,
    AppUpdateEvent: AppUpdateEventSchema,
    AppVersion: AppVersionSchema,
    ApprovalUrlInfo: ApprovalUrlInfoSchema,
    AuthenticationToken: AuthenticationTokenSchema,
    AutoInstallConstraint: AutoInstallConstraintSchema,
    AutoInstallPolicy: AutoInstallPolicySchema,
    ConfigurationVariables: ConfigurationVariablesSchema,
    CreateEnrollmentTokenResponse: CreateEnrollmentTokenResponseSchema,
    Device: DeviceSchema,
    DeviceReport: DeviceReportSchema,
    DeviceReportUpdateEvent: DeviceReportUpdateEventSchema,
    DeviceState: DeviceStateSchema,
    DevicesListResponse: DevicesListResponseSchema,
    Enterprise: EnterpriseSchema,
    EnterpriseAccount: EnterpriseAccountSchema,
    EnterpriseAuthenticationAppLinkConfig: EnterpriseAuthenticationAppLinkConfigSchema,
    EnterprisesListResponse: EnterprisesListResponseSchema,
    EnterprisesSendTestPushNotificationResponse: EnterprisesSendTestPushNotificationResponseSchema,
    Entitlement: EntitlementSchema,
    EntitlementsListResponse: EntitlementsListResponseSchema,
    GoogleAuthenticationSettings: GoogleAuthenticationSettingsSchema,
    GroupLicense: GroupLicenseSchema,
    GroupLicenseUsersListResponse: GroupLicenseUsersListResponseSchema,
    GroupLicensesListResponse: GroupLicensesListResponseSchema,
    Install: InstallSchema,
    InstallFailureEvent: InstallFailureEventSchema,
    InstallsListResponse: InstallsListResponseSchema,
    KeyedAppState: KeyedAppStateSchema,
    LocalizedText: LocalizedTextSchema,
    MaintenanceWindow: MaintenanceWindowSchema,
    ManagedConfiguration: ManagedConfigurationSchema,
    ManagedConfigurationsForDeviceListResponse: ManagedConfigurationsForDeviceListResponseSchema,
    ManagedConfigurationsForUserListResponse: ManagedConfigurationsForUserListResponseSchema,
    ManagedConfigurationsSettings: ManagedConfigurationsSettingsSchema,
    ManagedConfigurationsSettingsListResponse: ManagedConfigurationsSettingsListResponseSchema,
    ManagedProperty: ManagedPropertySchema,
    ManagedPropertyBundle: ManagedPropertyBundleSchema,
    NewDeviceEvent: NewDeviceEventSchema,
    NewPermissionsEvent: NewPermissionsEventSchema,
    Notification: NotificationSchema,
    NotificationSet: NotificationSetSchema,
    PageInfo: PageInfoSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    Product: ProductSchema,
    ProductApprovalEvent: ProductApprovalEventSchema,
    ProductAvailabilityChangeEvent: ProductAvailabilityChangeEventSchema,
    ProductPermission: ProductPermissionSchema,
    ProductPermissions: ProductPermissionsSchema,
    ProductPolicy: ProductPolicySchema,
    ProductSet: ProductSetSchema,
    ProductSigningCertificate: ProductSigningCertificateSchema,
    ProductVisibility: ProductVisibilitySchema,
    ProductsApproveRequest: ProductsApproveRequestSchema,
    ProductsGenerateApprovalUrlResponse: ProductsGenerateApprovalUrlResponseSchema,
    ProductsListResponse: ProductsListResponseSchema,
    ServiceAccount: ServiceAccountSchema,
    ServiceAccountKey: ServiceAccountKeySchema,
    ServiceAccountKeysListResponse: ServiceAccountKeysListResponseSchema,
    SignupInfo: SignupInfoSchema,
    StoreCluster: StoreClusterSchema,
    StoreLayout: StoreLayoutSchema,
    StoreLayoutClustersListResponse: StoreLayoutClustersListResponseSchema,
    StoreLayoutPagesListResponse: StoreLayoutPagesListResponseSchema,
    StorePage: StorePageSchema,
    TokenPagination: TokenPaginationSchema,
    TrackInfo: TrackInfoSchema,
    User: UserSchema,
    UsersListResponse: UsersListResponseSchema,
    VariableSet: VariableSetSchema,
    WebApp: WebAppSchema,
    WebAppIcon: WebAppIconSchema,
    WebAppsListResponse: WebAppsListResponseSchema,
  })
  .get('/androidenterprise/v1/enterprises', ({ query }) => { throw new Error('Not implemented') }, {
    query: AndroidenterpriseModel.androidenterpriseEnterprisesListQuery,
    response: { 200: 'EnterprisesListResponse' },
    detail: {
      tags: ['enterprises'],
      description:
        'Looks up an enterprise by domain name. This is only supported for enterprises created via the Google-initiated creation flow. Lookup of the id is not needed for enterprises created via the EMM-initiated flow since the EMM learns the enterprise ID in the callback specified in the Enterprises.generateSignupUrl call.',
      operationId: 'androidenterprise.enterprises.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .post('/androidenterprise/v1/enterprises/acknowledgeNotificationSet', ({ query }) => { throw new Error('Not implemented') }, {
    query: AndroidenterpriseModel.androidenterpriseEnterprisesAcknowledgeNotificationSetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['enterprises'],
      description:
        'Acknowledges notifications that were received from Enterprises.PullNotificationSet to prevent subsequent calls from returning the same notifications.',
      operationId: 'androidenterprise.enterprises.acknowledgeNotificationSet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .post('/androidenterprise/v1/enterprises/completeSignup', ({ query }) => { throw new Error('Not implemented') }, {
    query: AndroidenterpriseModel.androidenterpriseEnterprisesCompleteSignupQuery,
    response: { 200: 'Enterprise' },
    detail: {
      tags: ['enterprises'],
      description:
        'Completes the signup flow, by specifying the Completion token and Enterprise token. This request must not be called multiple times for a given Enterprise Token.',
      operationId: 'androidenterprise.enterprises.completeSignup',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .post('/androidenterprise/v1/enterprises/enroll', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AndroidenterpriseModel.androidenterpriseEnterprisesEnrollQuery,
    body: 'Enterprise',
    response: { 200: 'Enterprise' },
    detail: {
      tags: ['enterprises'],
      description: 'Enrolls an enterprise with the calling EMM.',
      operationId: 'androidenterprise.enterprises.enroll',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .post('/androidenterprise/v1/enterprises/pullNotificationSet', ({ query }) => { throw new Error('Not implemented') }, {
    query: AndroidenterpriseModel.androidenterpriseEnterprisesPullNotificationSetQuery,
    response: { 200: 'NotificationSet' },
    detail: {
      tags: ['enterprises'],
      description:
        'Pulls and returns a notification set for the enterprises associated with the service account authenticated for the request. The notification set may be empty if no notification are pending. A notification set returned needs to be acknowledged within 20 seconds by calling Enterprises.AcknowledgeNotificationSet, unless the notification set is empty. Notifications that are not acknowledged within the 20 seconds will eventually be included again in the response to another PullNotificationSet request, and those that are never acknowledged will ultimately be deleted according to the Google Cloud Platform Pub/Sub system policy. Multiple requests might be performed concurrently to retrieve notifications, in which case the pending notifications (if any) will be split among each caller, if any are pending. If no notifications are present, an empty notification list is returned. Subsequent requests may return more notifications once they become available.',
      operationId: 'androidenterprise.enterprises.pullNotificationSet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .post('/androidenterprise/v1/enterprises/signupUrl', ({ query }) => { throw new Error('Not implemented') }, {
    query: AndroidenterpriseModel.androidenterpriseEnterprisesGenerateSignupUrlQuery,
    response: { 200: 'SignupInfo' },
    detail: {
      tags: ['enterprises'],
      description: 'Generates a sign-up URL.',
      operationId: 'androidenterprise.enterprises.generateSignupUrl',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .get('/androidenterprise/v1/enterprises/:enterpriseId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseEnterprisesGetParams,
    query: AndroidenterpriseModel.androidenterpriseEnterprisesGetQuery,
    response: { 200: 'Enterprise' },
    detail: {
      tags: ['enterprises'],
      description: 'Retrieves the name and domain of an enterprise.',
      operationId: 'androidenterprise.enterprises.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .put('/androidenterprise/v1/enterprises/:enterpriseId/account', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseEnterprisesSetAccountParams,
    query: AndroidenterpriseModel.androidenterpriseEnterprisesSetAccountQuery,
    body: 'EnterpriseAccount',
    response: { 200: 'EnterpriseAccount' },
    detail: {
      tags: ['enterprises'],
      description:
        'Sets the account that will be used to authenticate to the API as the enterprise.',
      operationId: 'androidenterprise.enterprises.setAccount',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/createEnrollmentToken',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEnterprisesCreateEnrollmentTokenParams,
      query: AndroidenterpriseModel.androidenterpriseEnterprisesCreateEnrollmentTokenQuery,
      response: { 200: 'CreateEnrollmentTokenResponse' },
      detail: {
        tags: ['enterprises'],
        description:
          'Returns a token for device enrollment. The DPC can encode this token within the QR/NFC/zero-touch enrollment payload or fetch it before calling the on-device API to authenticate the user. The token can be generated for each device or reused across multiple devices.',
        operationId: 'androidenterprise.enterprises.createEnrollmentToken',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/createWebToken',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEnterprisesCreateWebTokenParams,
      query: AndroidenterpriseModel.androidenterpriseEnterprisesCreateWebTokenQuery,
      body: 'AdministratorWebTokenSpec',
      response: { 200: 'AdministratorWebToken' },
      detail: {
        tags: ['enterprises'],
        description:
          'Returns a unique token to access an embeddable UI. To generate a web UI, pass the generated token into the managed Google Play javascript API. Each token may only be used to start one UI session. See the javascript API documentation for further information.',
        operationId: 'androidenterprise.enterprises.createWebToken',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get('/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseGrouplicensesListParams,
    query: AndroidenterpriseModel.androidenterpriseGrouplicensesListQuery,
    response: { 200: 'GroupLicensesListResponse' },
    detail: {
      tags: ['grouplicenses'],
      description:
        'Retrieves IDs of all products for which the enterprise has a group license. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.grouplicenses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses/:groupLicenseId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseGrouplicensesGetParams,
      query: AndroidenterpriseModel.androidenterpriseGrouplicensesGetQuery,
      response: { 200: 'GroupLicense' },
      detail: {
        tags: ['grouplicenses'],
        description:
          "Retrieves details of an enterprise's group license for a product. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.",
        operationId: 'androidenterprise.grouplicenses.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses/:groupLicenseId/users',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseGrouplicenseusersListParams,
      query: AndroidenterpriseModel.androidenterpriseGrouplicenseusersListQuery,
      response: { 200: 'GroupLicenseUsersListResponse' },
      detail: {
        tags: ['grouplicenseusers'],
        description:
          'Retrieves the IDs of the users who have been granted entitlements under the license. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
        operationId: 'androidenterprise.grouplicenseusers.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get('/androidenterprise/v1/enterprises/:enterpriseId/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseProductsListParams,
    query: AndroidenterpriseModel.androidenterpriseProductsListQuery,
    response: { 200: 'ProductsListResponse' },
    detail: {
      tags: ['products'],
      description:
        'Finds approved products that match a query, or all approved products if there is no query. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
      operationId: 'androidenterprise.products.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseProductsGetParams,
      query: AndroidenterpriseModel.androidenterpriseProductsGetQuery,
      response: { 200: 'Product' },
      detail: {
        tags: ['products'],
        description: 'Retrieves details of a product for display to an enterprise admin.',
        operationId: 'androidenterprise.products.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/appRestrictionsSchema',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseProductsGetAppRestrictionsSchemaParams,
      query: AndroidenterpriseModel.androidenterpriseProductsGetAppRestrictionsSchemaQuery,
      response: { 200: 'AppRestrictionsSchema' },
      detail: {
        tags: ['products'],
        description:
          'Retrieves the schema that defines the configurable properties for this product. All products have a schema, but this schema may be empty if no managed configurations have been defined. This schema can be used to populate a UI that allows an admin to configure the product. To apply a managed configuration based on the schema obtained using this API, see Managed Configurations through Play.',
        operationId: 'androidenterprise.products.getAppRestrictionsSchema',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/approve',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseProductsApproveParams,
      query: AndroidenterpriseModel.androidenterpriseProductsApproveQuery,
      body: 'ProductsApproveRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['products'],
        description:
          ' Approves the specified product and the relevant app permissions, if any. The maximum number of products that you can approve per enterprise customer is 1,000. To learn how to use managed Google Play to design and create a store layout to display approved products to your users, see Store Layout Design. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
        operationId: 'androidenterprise.products.approve',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/generateApprovalUrl',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseProductsGenerateApprovalUrlParams,
      query: AndroidenterpriseModel.androidenterpriseProductsGenerateApprovalUrlQuery,
      response: { 200: 'ProductsGenerateApprovalUrlResponse' },
      detail: {
        tags: ['products'],
        description:
          'Generates a URL that can be rendered in an iframe to display the permissions (if any) of a product. An enterprise admin must view these permissions and accept them on behalf of their organization in order to approve that product. Admins should accept the displayed permissions by interacting with a separate UI element in the EMM console, which in turn should trigger the use of this URL as the approvalUrlInfo.approvalUrl property in a Products.approve call to approve the product. This URL can only be used to display permissions for up to 1 day. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
        operationId: 'androidenterprise.products.generateApprovalUrl',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/managedConfigurationsSettings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationssettingsListParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationssettingsListQuery,
      response: { 200: 'ManagedConfigurationsSettingsListResponse' },
      detail: {
        tags: ['managedconfigurationssettings'],
        description: 'Lists all the managed configurations settings for the specified app.',
        operationId: 'androidenterprise.managedconfigurationssettings.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/permissions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseProductsGetPermissionsParams,
      query: AndroidenterpriseModel.androidenterpriseProductsGetPermissionsQuery,
      response: { 200: 'ProductPermissions' },
      detail: {
        tags: ['products'],
        description: 'Retrieves the Android app permissions required by this app.',
        operationId: 'androidenterprise.products.getPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/unapprove',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseProductsUnapproveParams,
      query: AndroidenterpriseModel.androidenterpriseProductsUnapproveQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['products'],
        description:
          'Unapproves the specified product (and the relevant app permissions, if any) **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
        operationId: 'androidenterprise.products.unapprove',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/sendTestPushNotification',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEnterprisesSendTestPushNotificationParams,
      query: AndroidenterpriseModel.androidenterpriseEnterprisesSendTestPushNotificationQuery,
      response: { 200: 'EnterprisesSendTestPushNotificationResponse' },
      detail: {
        tags: ['enterprises'],
        description:
          'Sends a test notification to validate the EMM integration with the Google Cloud Pub/Sub service for this enterprise.',
        operationId: 'androidenterprise.enterprises.sendTestPushNotification',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccount',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEnterprisesGetServiceAccountParams,
      query: AndroidenterpriseModel.androidenterpriseEnterprisesGetServiceAccountQuery,
      response: { 200: 'ServiceAccount' },
      detail: {
        tags: ['enterprises'],
        description:
          'Returns a service account and credentials. The service account can be bound to the enterprise by calling setAccount. The service account is unique to this enterprise and EMM, and will be deleted if the enterprise is unbound. The credentials contain private key data and are not stored server-side. This method can only be called after calling Enterprises.Enroll or Enterprises.CompleteSignup, and before Enterprises.SetAccount; at other times it will return an error. Subsequent calls after the first will generate a new, unique set of credentials, and invalidate the previously generated credentials. Once the service account is bound to the enterprise, it can be managed using the serviceAccountKeys resource.',
        operationId: 'androidenterprise.enterprises.getServiceAccount',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseServiceaccountkeysListParams,
      query: AndroidenterpriseModel.androidenterpriseServiceaccountkeysListQuery,
      response: { 200: 'ServiceAccountKeysListResponse' },
      detail: {
        tags: ['serviceaccountkeys'],
        description:
          'Lists all active credentials for the service account associated with this enterprise. Only the ID and key type are returned. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount.',
        operationId: 'androidenterprise.serviceaccountkeys.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseServiceaccountkeysInsertParams,
      query: AndroidenterpriseModel.androidenterpriseServiceaccountkeysInsertQuery,
      body: 'ServiceAccountKey',
      response: { 200: 'ServiceAccountKey' },
      detail: {
        tags: ['serviceaccountkeys'],
        description:
          'Generates new credentials for the service account associated with this enterprise. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount. Only the type of the key should be populated in the resource to be inserted.',
        operationId: 'androidenterprise.serviceaccountkeys.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys/:keyId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseServiceaccountkeysDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseServiceaccountkeysDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['serviceaccountkeys'],
        description:
          'Removes and invalidates the specified credentials for the service account associated with this enterprise. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount.',
        operationId: 'androidenterprise.serviceaccountkeys.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get('/androidenterprise/v1/enterprises/:enterpriseId/storeLayout', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseEnterprisesGetStoreLayoutParams,
    query: AndroidenterpriseModel.androidenterpriseEnterprisesGetStoreLayoutQuery,
    response: { 200: 'StoreLayout' },
    detail: {
      tags: ['enterprises'],
      description:
        'Returns the store layout for the enterprise. If the store layout has not been set, returns "basic" as the store layout type and no homepage.',
      operationId: 'androidenterprise.enterprises.getStoreLayout',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEnterprisesSetStoreLayoutParams,
      query: AndroidenterpriseModel.androidenterpriseEnterprisesSetStoreLayoutQuery,
      body: 'StoreLayout',
      response: { 200: 'StoreLayout' },
      detail: {
        tags: ['enterprises'],
        description:
          'Sets the store layout for the enterprise. By default, storeLayoutType is set to "basic" and the basic store layout is enabled. The basic layout only contains apps approved by the admin, and that have been added to the available product set for a user (using the setAvailableProductSet call). Apps on the page are sorted in order of their product ID value. If you create a custom store layout (by setting storeLayoutType = "custom" and setting a homepage), the basic store layout is disabled.',
        operationId: 'androidenterprise.enterprises.setStoreLayout',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutpagesListParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutpagesListQuery,
      response: { 200: 'StoreLayoutPagesListResponse' },
      detail: {
        tags: ['storelayoutpages'],
        description: 'Retrieves the details of all pages in the store.',
        operationId: 'androidenterprise.storelayoutpages.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutpagesInsertParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutpagesInsertQuery,
      body: 'StorePage',
      response: { 200: 'StorePage' },
      detail: {
        tags: ['storelayoutpages'],
        description: 'Inserts a new store page.',
        operationId: 'androidenterprise.storelayoutpages.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutpagesGetParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutpagesGetQuery,
      response: { 200: 'StorePage' },
      detail: {
        tags: ['storelayoutpages'],
        description: 'Retrieves details of a store page.',
        operationId: 'androidenterprise.storelayoutpages.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutpagesUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutpagesUpdateQuery,
      body: 'StorePage',
      response: { 200: 'StorePage' },
      detail: {
        tags: ['storelayoutpages'],
        description: 'Updates the content of a store page.',
        operationId: 'androidenterprise.storelayoutpages.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutpagesDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutpagesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['storelayoutpages'],
        description: 'Deletes a store page.',
        operationId: 'androidenterprise.storelayoutpages.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutclustersListParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutclustersListQuery,
      response: { 200: 'StoreLayoutClustersListResponse' },
      detail: {
        tags: ['storelayoutclusters'],
        description: 'Retrieves the details of all clusters on the specified page.',
        operationId: 'androidenterprise.storelayoutclusters.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutclustersInsertParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutclustersInsertQuery,
      body: 'StoreCluster',
      response: { 200: 'StoreCluster' },
      detail: {
        tags: ['storelayoutclusters'],
        description: 'Inserts a new cluster in a page.',
        operationId: 'androidenterprise.storelayoutclusters.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutclustersGetParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutclustersGetQuery,
      response: { 200: 'StoreCluster' },
      detail: {
        tags: ['storelayoutclusters'],
        description: 'Retrieves details of a cluster.',
        operationId: 'androidenterprise.storelayoutclusters.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutclustersUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutclustersUpdateQuery,
      body: 'StoreCluster',
      response: { 200: 'StoreCluster' },
      detail: {
        tags: ['storelayoutclusters'],
        description: 'Updates a cluster.',
        operationId: 'androidenterprise.storelayoutclusters.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseStorelayoutclustersDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseStorelayoutclustersDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['storelayoutclusters'],
        description: 'Deletes a cluster.',
        operationId: 'androidenterprise.storelayoutclusters.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post('/androidenterprise/v1/enterprises/:enterpriseId/unenroll', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseEnterprisesUnenrollParams,
    query: AndroidenterpriseModel.androidenterpriseEnterprisesUnenrollQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['enterprises'],
      description: 'Unenrolls an enterprise from the calling EMM.',
      operationId: 'androidenterprise.enterprises.unenroll',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .get('/androidenterprise/v1/enterprises/:enterpriseId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseUsersListParams,
    query: AndroidenterpriseModel.androidenterpriseUsersListQuery,
    response: { 200: 'UsersListResponse' },
    detail: {
      tags: ['users'],
      description:
        'Looks up a user by primary email address. This is only supported for Google-managed users. Lookup of the id is not needed for EMM-managed users because the id is already returned in the result of the Users.insert call.',
      operationId: 'androidenterprise.users.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .post('/androidenterprise/v1/enterprises/:enterpriseId/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseUsersInsertParams,
    query: AndroidenterpriseModel.androidenterpriseUsersInsertQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description:
        'Creates a new EMM-managed user. The Users resource passed in the body of the request should include an accountIdentifier and an accountType. If a corresponding user already exists with the same account identifier, the user will be updated with the resource. In this case only the displayName field can be changed.',
      operationId: 'androidenterprise.users.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .get('/androidenterprise/v1/enterprises/:enterpriseId/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseUsersGetParams,
    query: AndroidenterpriseModel.androidenterpriseUsersGetQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: "Retrieves a user's details.",
      operationId: 'androidenterprise.users.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseUsersUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseUsersUpdateQuery,
      body: 'User',
      response: { 200: 'User' },
      detail: {
        tags: ['users'],
        description:
          'Updates the details of an EMM-managed user. Can be used with EMM-managed users only (not Google managed users). Pass the new details in the Users resource in the request body. Only the displayName field can be changed. Other fields must either be unset or have the currently active value.',
        operationId: 'androidenterprise.users.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseUsersDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseUsersDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['users'],
        description: 'Deleted an EMM-managed user.',
        operationId: 'androidenterprise.users.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/authenticationToken',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseUsersGenerateAuthenticationTokenParams,
      query: AndroidenterpriseModel.androidenterpriseUsersGenerateAuthenticationTokenQuery,
      response: { 200: 'AuthenticationToken' },
      detail: {
        tags: ['users'],
        description:
          'Generates an authentication token which the device policy client can use to provision the given EMM-managed user account on a device. The generated token is single-use and expires after a few minutes. You can provision a maximum of 10 devices per user. This call only works with EMM-managed accounts.',
        operationId: 'androidenterprise.users.generateAuthenticationToken',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/availableProductSet',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseUsersGetAvailableProductSetParams,
      query: AndroidenterpriseModel.androidenterpriseUsersGetAvailableProductSetQuery,
      response: { 200: 'ProductSet' },
      detail: {
        tags: ['users'],
        description:
          'Retrieves the set of products a user is entitled to access. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
        operationId: 'androidenterprise.users.getAvailableProductSet',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/availableProductSet',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseUsersSetAvailableProductSetParams,
      query: AndroidenterpriseModel.androidenterpriseUsersSetAvailableProductSetQuery,
      body: 'ProductSet',
      response: { 200: 'ProductSet' },
      detail: {
        tags: ['users'],
        description:
          'Modifies the set of products that a user is entitled to access (referred to as *whitelisted* products). Only products that are approved or products that were previously approved (products with revoked approval) can be whitelisted. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
        operationId: 'androidenterprise.users.setAvailableProductSet',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/deviceAccess',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseUsersRevokeDeviceAccessParams,
      query: AndroidenterpriseModel.androidenterpriseUsersRevokeDeviceAccessQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['users'],
        description:
          'Revokes access to all devices currently provisioned to the user. The user will no longer be able to use the managed Play store on any of their managed devices. This call only works with EMM-managed accounts.',
        operationId: 'androidenterprise.users.revokeDeviceAccess',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseDevicesListParams,
      query: AndroidenterpriseModel.androidenterpriseDevicesListQuery,
      response: { 200: 'DevicesListResponse' },
      detail: {
        tags: ['devices'],
        description: "Retrieves the IDs of all of a user's devices.",
        operationId: 'androidenterprise.devices.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseDevicesGetParams,
      query: AndroidenterpriseModel.androidenterpriseDevicesGetQuery,
      response: { 200: 'Device' },
      detail: {
        tags: ['devices'],
        description: 'Retrieves the details of a device.',
        operationId: 'androidenterprise.devices.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseDevicesUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseDevicesUpdateQuery,
      body: 'Device',
      response: { 200: 'Device' },
      detail: {
        tags: ['devices'],
        description:
          'Updates the device policy. To ensure the policy is properly enforced, you need to prevent unmanaged accounts from accessing Google Play by setting the allowed_accounts in the managed configuration for the Google Play package. See restrict accounts in Google Play. When provisioning a new device, you should set the device policy using this method before adding the managed Google Play Account to the device, otherwise the policy will not be applied for a short period of time after adding the account to the device.',
        operationId: 'androidenterprise.devices.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/forceReportUpload',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseDevicesForceReportUploadParams,
      query: AndroidenterpriseModel.androidenterpriseDevicesForceReportUploadQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['devices'],
        description:
          'Uploads a report containing any changes in app states on the device since the last report was generated. You can call this method up to 3 times every 24 hours for a given device. If you exceed the quota, then the Google Play EMM API returns HTTP 429 Too Many Requests.',
        operationId: 'androidenterprise.devices.forceReportUpload',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseInstallsListParams,
      query: AndroidenterpriseModel.androidenterpriseInstallsListQuery,
      response: { 200: 'InstallsListResponse' },
      detail: {
        tags: ['installs'],
        description: 'Retrieves the details of all apps installed on the specified device.',
        operationId: 'androidenterprise.installs.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseInstallsGetParams,
      query: AndroidenterpriseModel.androidenterpriseInstallsGetQuery,
      response: { 200: 'Install' },
      detail: {
        tags: ['installs'],
        description: 'Retrieves details of an installation of an app on a device.',
        operationId: 'androidenterprise.installs.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseInstallsUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseInstallsUpdateQuery,
      body: 'Install',
      response: { 200: 'Install' },
      detail: {
        tags: ['installs'],
        description:
          'Requests to install the latest version of an app to a device. If the app is already installed, then it is updated to the latest version if necessary.',
        operationId: 'androidenterprise.installs.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseInstallsDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseInstallsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['installs'],
        description:
          'Requests to remove an app from a device. A call to get or list will still show the app as installed on the device until it is actually removed.',
        operationId: 'androidenterprise.installs.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationsfordeviceListParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationsfordeviceListQuery,
      response: { 200: 'ManagedConfigurationsForDeviceListResponse' },
      detail: {
        tags: ['managedconfigurationsfordevice'],
        description:
          'Lists all the per-device managed configurations for the specified device. Only the ID is set.',
        operationId: 'androidenterprise.managedconfigurationsfordevice.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationsfordeviceGetParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationsfordeviceGetQuery,
      response: { 200: 'ManagedConfiguration' },
      detail: {
        tags: ['managedconfigurationsfordevice'],
        description: 'Retrieves details of a per-device managed configuration.',
        operationId: 'androidenterprise.managedconfigurationsfordevice.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationsfordeviceUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationsfordeviceUpdateQuery,
      body: 'ManagedConfiguration',
      response: { 200: 'ManagedConfiguration' },
      detail: {
        tags: ['managedconfigurationsfordevice'],
        description:
          'Adds or updates a per-device managed configuration for an app for the specified device.',
        operationId: 'androidenterprise.managedconfigurationsfordevice.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationsfordeviceDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationsfordeviceDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['managedconfigurationsfordevice'],
        description:
          'Removes a per-device managed configuration for an app for the specified device.',
        operationId: 'androidenterprise.managedconfigurationsfordevice.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/state',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseDevicesGetStateParams,
      query: AndroidenterpriseModel.androidenterpriseDevicesGetStateQuery,
      response: { 200: 'DeviceState' },
      detail: {
        tags: ['devices'],
        description:
          "Retrieves whether a device's access to Google services is enabled or disabled. The device state takes effect only if enforcing EMM policies on Android devices is enabled in the Google Admin Console. Otherwise, the device state is ignored and all devices are allowed access to Google services. This is only supported for Google-managed users.",
        operationId: 'androidenterprise.devices.getState',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/state',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseDevicesSetStateParams,
      query: AndroidenterpriseModel.androidenterpriseDevicesSetStateQuery,
      body: 'DeviceState',
      response: { 200: 'DeviceState' },
      detail: {
        tags: ['devices'],
        description:
          "Sets whether a device's access to Google services is enabled or disabled. The device state takes effect only if enforcing EMM policies on Android devices is enabled in the Google Admin Console. Otherwise, the device state is ignored and all devices are allowed access to Google services. This is only supported for Google-managed users.",
        operationId: 'androidenterprise.devices.setState',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEntitlementsListParams,
      query: AndroidenterpriseModel.androidenterpriseEntitlementsListQuery,
      response: { 200: 'EntitlementsListResponse' },
      detail: {
        tags: ['entitlements'],
        description:
          'Lists all entitlements for the specified user. Only the ID is set. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
        operationId: 'androidenterprise.entitlements.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEntitlementsGetParams,
      query: AndroidenterpriseModel.androidenterpriseEntitlementsGetQuery,
      response: { 200: 'Entitlement' },
      detail: {
        tags: ['entitlements'],
        description:
          'Retrieves details of an entitlement. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
        operationId: 'androidenterprise.entitlements.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEntitlementsUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseEntitlementsUpdateQuery,
      body: 'Entitlement',
      response: { 200: 'Entitlement' },
      detail: {
        tags: ['entitlements'],
        description:
          'Adds or updates an entitlement to an app for a user. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
        operationId: 'androidenterprise.entitlements.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseEntitlementsDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseEntitlementsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['entitlements'],
        description:
          'Removes an entitlement to an app for a user. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
        operationId: 'androidenterprise.entitlements.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationsforuserListParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationsforuserListQuery,
      response: { 200: 'ManagedConfigurationsForUserListResponse' },
      detail: {
        tags: ['managedconfigurationsforuser'],
        description:
          'Lists all the per-user managed configurations for the specified user. Only the ID is set.',
        operationId: 'androidenterprise.managedconfigurationsforuser.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationsforuserGetParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationsforuserGetQuery,
      response: { 200: 'ManagedConfiguration' },
      detail: {
        tags: ['managedconfigurationsforuser'],
        description:
          'Retrieves details of a per-user managed configuration for an app for the specified user.',
        operationId: 'androidenterprise.managedconfigurationsforuser.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationsforuserUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationsforuserUpdateQuery,
      body: 'ManagedConfiguration',
      response: { 200: 'ManagedConfiguration' },
      detail: {
        tags: ['managedconfigurationsforuser'],
        description:
          'Adds or updates the managed configuration settings for an app for the specified user. If you support the Managed configurations iframe, you can apply managed configurations to a user by specifying an mcmId and its associated configuration variables (if any) in the request. Alternatively, all EMMs can apply managed configurations by passing a list of managed properties.',
        operationId: 'androidenterprise.managedconfigurationsforuser.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseManagedconfigurationsforuserDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseManagedconfigurationsforuserDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['managedconfigurationsforuser'],
        description: 'Removes a per-user managed configuration for an app for the specified user.',
        operationId: 'androidenterprise.managedconfigurationsforuser.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get('/androidenterprise/v1/enterprises/:enterpriseId/webApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterpriseWebappsListParams,
    query: AndroidenterpriseModel.androidenterpriseWebappsListQuery,
    response: { 200: 'WebAppsListResponse' },
    detail: {
      tags: ['webapps'],
      description: 'Retrieves the details of all web apps for a given enterprise.',
      operationId: 'androidenterprise.webapps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseWebappsInsertParams,
      query: AndroidenterpriseModel.androidenterpriseWebappsInsertQuery,
      body: 'WebApp',
      response: { 200: 'WebApp' },
      detail: {
        tags: ['webapps'],
        description: 'Creates a new web app for the enterprise.',
        operationId: 'androidenterprise.webapps.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseWebappsGetParams,
      query: AndroidenterpriseModel.androidenterpriseWebappsGetQuery,
      response: { 200: 'WebApp' },
      detail: {
        tags: ['webapps'],
        description: 'Gets an existing web app.',
        operationId: 'androidenterprise.webapps.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseWebappsUpdateParams,
      query: AndroidenterpriseModel.androidenterpriseWebappsUpdateQuery,
      body: 'WebApp',
      response: { 200: 'WebApp' },
      detail: {
        tags: ['webapps'],
        description: 'Updates an existing web app.',
        operationId: 'androidenterprise.webapps.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidenterpriseModel.androidenterpriseWebappsDeleteParams,
      query: AndroidenterpriseModel.androidenterpriseWebappsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['webapps'],
        description: 'Deletes an existing web app.',
        operationId: 'androidenterprise.webapps.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
            Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
          },
        ],
      },
    },
  )
  .get('/androidenterprise/v1/permissions/:permissionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidenterpriseModel.androidenterprisePermissionsGetParams,
    query: AndroidenterpriseModel.androidenterprisePermissionsGetQuery,
    response: { 200: 'Permission' },
    detail: {
      tags: ['permissions'],
      description:
        'Retrieves details of an Android app permission for display to an enterprise admin.',
      operationId: 'androidenterprise.permissions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
    },
  })
