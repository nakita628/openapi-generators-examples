import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AdministratorWebTokenSchema,
  AdministratorWebTokenSpecSchema,
  AppRestrictionsSchemaSchema,
  AuthenticationTokenSchema,
  CreateEnrollmentTokenResponseSchema,
  DeviceSchema,
  DeviceStateSchema,
  DevicesListResponseSchema,
  EnterpriseSchema,
  EnterpriseAccountSchema,
  EnterprisesListResponseSchema,
  EnterprisesSendTestPushNotificationResponseSchema,
  EntitlementSchema,
  EntitlementsListResponseSchema,
  GroupLicenseSchema,
  GroupLicenseUsersListResponseSchema,
  GroupLicensesListResponseSchema,
  InstallSchema,
  InstallsListResponseSchema,
  ManagedConfigurationSchema,
  ManagedConfigurationsForDeviceListResponseSchema,
  ManagedConfigurationsForUserListResponseSchema,
  ManagedConfigurationsSettingsListResponseSchema,
  NotificationSetSchema,
  PermissionSchema,
  ProductSchema,
  ProductPermissionsSchema,
  ProductSetSchema,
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
  UserSchema,
  UsersListResponseSchema,
  WebAppSchema,
  WebAppsListResponseSchema,
} from '../components'

export const androidenterpriseHandler = new Hono()
  .get(
    '/androidenterprise/v1/enterprises',
    describeRoute({
      description:
        'Looks up an enterprise by domain name. This is only supported for enterprises created via the Google-initiated creation flow. Lookup of the id is not needed for enterprises created via the EMM-initiated flow since the EMM learns the enterprise ID in the callback specified in the Enterprises.generateSignupUrl call.',
      operationId: 'androidenterprise.enterprises.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnterprisesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        domain: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/acknowledgeNotificationSet',
    describeRoute({
      description:
        'Acknowledges notifications that were received from Enterprises.PullNotificationSet to prevent subsequent calls from returning the same notifications.',
      operationId: 'androidenterprise.enterprises.acknowledgeNotificationSet',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          notificationSetId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/completeSignup',
    describeRoute({
      description:
        'Completes the signup flow, by specifying the Completion token and Enterprise token. This request must not be called multiple times for a given Enterprise Token.',
      operationId: 'androidenterprise.enterprises.completeSignup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnterpriseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          completionToken: v.string(),
          enterpriseToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/enroll',
    describeRoute({
      description: 'Enrolls an enterprise with the calling EMM.',
      operationId: 'androidenterprise.enterprises.enroll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnterpriseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        token: v.string(),
      }),
    ),
    validator('json', EnterpriseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/pullNotificationSet',
    describeRoute({
      description:
        'Pulls and returns a notification set for the enterprises associated with the service account authenticated for the request. The notification set may be empty if no notification are pending. A notification set returned needs to be acknowledged within 20 seconds by calling Enterprises.AcknowledgeNotificationSet, unless the notification set is empty. Notifications that are not acknowledged within the 20 seconds will eventually be included again in the response to another PullNotificationSet request, and those that are never acknowledged will ultimately be deleted according to the Google Cloud Platform Pub/Sub system policy. Multiple requests might be performed concurrently to retrieve notifications, in which case the pending notifications (if any) will be split among each caller, if any are pending. If no notifications are present, an empty notification list is returned. Subsequent requests may return more notifications once they become available.',
      operationId: 'androidenterprise.enterprises.pullNotificationSet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          requestMode: v.picklist(['waitForNotifications', 'returnImmediately']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/signupUrl',
    describeRoute({
      description: 'Generates a sign-up URL.',
      operationId: 'androidenterprise.enterprises.generateSignupUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SignupInfoSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          callbackUrl: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId',
    describeRoute({
      description: 'Retrieves the name and domain of an enterprise.',
      operationId: 'androidenterprise.enterprises.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnterpriseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/account',
    describeRoute({
      description:
        'Sets the account that will be used to authenticate to the API as the enterprise.',
      operationId: 'androidenterprise.enterprises.setAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnterpriseAccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', EnterpriseAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/createEnrollmentToken',
    describeRoute({
      description:
        'Returns a token for device enrollment. The DPC can encode this token within the QR/NFC/zero-touch enrollment payload or fetch it before calling the on-device API to authenticate the user. The token can be generated for each device or reused across multiple devices.',
      operationId: 'androidenterprise.enterprises.createEnrollmentToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CreateEnrollmentTokenResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          deviceType: v.picklist(['unknown', 'dedicatedDevice', 'knowledgeWorker']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/createWebToken',
    describeRoute({
      description:
        'Returns a unique token to access an embeddable UI. To generate a web UI, pass the generated token into the managed Google Play javascript API. Each token may only be used to start one UI session. See the javascript API documentation for further information.',
      operationId: 'androidenterprise.enterprises.createWebToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdministratorWebTokenSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AdministratorWebTokenSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses',
    describeRoute({
      description:
        'Retrieves IDs of all products for which the enterprise has a group license. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.grouplicenses.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupLicensesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['grouplicenses'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses/:groupLicenseId',
    describeRoute({
      description:
        "Retrieves details of an enterprise's group license for a product. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.",
      operationId: 'androidenterprise.grouplicenses.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupLicenseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['grouplicenses'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), groupLicenseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/groupLicenses/:groupLicenseId/users',
    describeRoute({
      description:
        'Retrieves the IDs of the users who have been granted entitlements under the license. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.grouplicenseusers.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GroupLicenseUsersListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['grouplicenseusers'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), groupLicenseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products',
    describeRoute({
      description:
        'Finds approved products that match a query, or all approved products if there is no query. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
      operationId: 'androidenterprise.products.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          approved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          language: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          query: v.string(),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId',
    describeRoute({
      description: 'Retrieves details of a product for display to an enterprise admin.',
      operationId: 'androidenterprise.products.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), productId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          language: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/appRestrictionsSchema',
    describeRoute({
      description:
        'Retrieves the schema that defines the configurable properties for this product. All products have a schema, but this schema may be empty if no managed configurations have been defined. This schema can be used to populate a UI that allows an admin to configure the product. To apply a managed configuration based on the schema obtained using this API, see Managed Configurations through Play.',
      operationId: 'androidenterprise.products.getAppRestrictionsSchema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppRestrictionsSchemaSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), productId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          language: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/approve',
    describeRoute({
      description:
        ' Approves the specified product and the relevant app permissions, if any. The maximum number of products that you can approve per enterprise customer is 1,000. To learn how to use managed Google Play to design and create a store layout to display approved products to your users, see Store Layout Design. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
      operationId: 'androidenterprise.products.approve',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), productId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ProductsApproveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/generateApprovalUrl',
    describeRoute({
      description:
        'Generates a URL that can be rendered in an iframe to display the permissions (if any) of a product. An enterprise admin must view these permissions and accept them on behalf of their organization in order to approve that product. Admins should accept the displayed permissions by interacting with a separate UI element in the EMM console, which in turn should trigger the use of this URL as the approvalUrlInfo.approvalUrl property in a Products.approve call to approve the product. This URL can only be used to display permissions for up to 1 day. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
      operationId: 'androidenterprise.products.generateApprovalUrl',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ProductsGenerateApprovalUrlResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), productId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          languageCode: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/managedConfigurationsSettings',
    describeRoute({
      description: 'Lists all the managed configurations settings for the specified app.',
      operationId: 'androidenterprise.managedconfigurationssettings.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ManagedConfigurationsSettingsListResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationssettings'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), productId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/permissions',
    describeRoute({
      description: 'Retrieves the Android app permissions required by this app.',
      operationId: 'androidenterprise.products.getPermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductPermissionsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), productId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/products/:productId/unapprove',
    describeRoute({
      description:
        'Unapproves the specified product (and the relevant app permissions, if any) **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.products.unapprove',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), productId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/sendTestPushNotification',
    describeRoute({
      description:
        'Sends a test notification to validate the EMM integration with the Google Cloud Pub/Sub service for this enterprise.',
      operationId: 'androidenterprise.enterprises.sendTestPushNotification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EnterprisesSendTestPushNotificationResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccount',
    describeRoute({
      description:
        'Returns a service account and credentials. The service account can be bound to the enterprise by calling setAccount. The service account is unique to this enterprise and EMM, and will be deleted if the enterprise is unbound. The credentials contain private key data and are not stored server-side. This method can only be called after calling Enterprises.Enroll or Enterprises.CompleteSignup, and before Enterprises.SetAccount; at other times it will return an error. Subsequent calls after the first will generate a new, unique set of credentials, and invalidate the previously generated credentials. Once the service account is bound to the enterprise, it can be managed using the serviceAccountKeys resource.',
      operationId: 'androidenterprise.enterprises.getServiceAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceAccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          keyType: v.picklist(['googleCredentials', 'pkcs12']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys',
    describeRoute({
      description:
        'Lists all active credentials for the service account associated with this enterprise. Only the ID and key type are returned. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount.',
      operationId: 'androidenterprise.serviceaccountkeys.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceAccountKeysListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['serviceaccountkeys'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys',
    describeRoute({
      description:
        'Generates new credentials for the service account associated with this enterprise. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount. Only the type of the key should be populated in the resource to be inserted.',
      operationId: 'androidenterprise.serviceaccountkeys.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceAccountKeySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['serviceaccountkeys'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ServiceAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/serviceAccountKeys/:keyId',
    describeRoute({
      description:
        'Removes and invalidates the specified credentials for the service account associated with this enterprise. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount.',
      operationId: 'androidenterprise.serviceaccountkeys.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['serviceaccountkeys'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), keyId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout',
    describeRoute({
      description:
        'Returns the store layout for the enterprise. If the store layout has not been set, returns "basic" as the store layout type and no homepage.',
      operationId: 'androidenterprise.enterprises.getStoreLayout',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoreLayoutSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout',
    describeRoute({
      description:
        'Sets the store layout for the enterprise. By default, storeLayoutType is set to "basic" and the basic store layout is enabled. The basic layout only contains apps approved by the admin, and that have been added to the available product set for a user (using the setAvailableProductSet call). Apps on the page are sorted in order of their product ID value. If you create a custom store layout (by setting storeLayoutType = "custom" and setting a homepage), the basic store layout is disabled.',
      operationId: 'androidenterprise.enterprises.setStoreLayout',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoreLayoutSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', StoreLayoutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages',
    describeRoute({
      description: 'Retrieves the details of all pages in the store.',
      operationId: 'androidenterprise.storelayoutpages.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoreLayoutPagesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutpages'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages',
    describeRoute({
      description: 'Inserts a new store page.',
      operationId: 'androidenterprise.storelayoutpages.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StorePageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutpages'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', StorePageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    describeRoute({
      description: 'Retrieves details of a store page.',
      operationId: 'androidenterprise.storelayoutpages.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StorePageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutpages'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    describeRoute({
      description: 'Updates the content of a store page.',
      operationId: 'androidenterprise.storelayoutpages.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StorePageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutpages'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', StorePageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId',
    describeRoute({
      description: 'Deletes a store page.',
      operationId: 'androidenterprise.storelayoutpages.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutpages'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters',
    describeRoute({
      description: 'Retrieves the details of all clusters on the specified page.',
      operationId: 'androidenterprise.storelayoutclusters.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StoreLayoutClustersListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutclusters'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters',
    describeRoute({
      description: 'Inserts a new cluster in a page.',
      operationId: 'androidenterprise.storelayoutclusters.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoreClusterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutclusters'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', StoreClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    describeRoute({
      description: 'Retrieves details of a cluster.',
      operationId: 'androidenterprise.storelayoutclusters.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoreClusterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutclusters'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), pageId: v.string(), clusterId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    describeRoute({
      description: 'Updates a cluster.',
      operationId: 'androidenterprise.storelayoutclusters.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoreClusterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutclusters'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), pageId: v.string(), clusterId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', StoreClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/storeLayout/pages/:pageId/clusters/:clusterId',
    describeRoute({
      description: 'Deletes a cluster.',
      operationId: 'androidenterprise.storelayoutclusters.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['storelayoutclusters'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), pageId: v.string(), clusterId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/unenroll',
    describeRoute({
      description: 'Unenrolls an enterprise from the calling EMM.',
      operationId: 'androidenterprise.enterprises.unenroll',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users',
    describeRoute({
      description:
        'Looks up a user by primary email address. This is only supported for Google-managed users. Lookup of the id is not needed for EMM-managed users because the id is already returned in the result of the Users.insert call.',
      operationId: 'androidenterprise.users.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsersListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        email: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/users',
    describeRoute({
      description:
        'Creates a new EMM-managed user. The Users resource passed in the body of the request should include an accountIdentifier and an accountType. If a corresponding user already exists with the same account identifier, the user will be updated with the resource. In this case only the displayName field can be changed.',
      operationId: 'androidenterprise.users.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId',
    describeRoute({
      description: "Retrieves a user's details.",
      operationId: 'androidenterprise.users.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId',
    describeRoute({
      description:
        'Updates the details of an EMM-managed user. Can be used with EMM-managed users only (not Google managed users). Pass the new details in the Users resource in the request body. Only the displayName field can be changed. Other fields must either be unset or have the currently active value.',
      operationId: 'androidenterprise.users.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId',
    describeRoute({
      description: 'Deleted an EMM-managed user.',
      operationId: 'androidenterprise.users.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/authenticationToken',
    describeRoute({
      description:
        'Generates an authentication token which the device policy client can use to provision the given EMM-managed user account on a device. The generated token is single-use and expires after a few minutes. You can provision a maximum of 10 devices per user. This call only works with EMM-managed accounts.',
      operationId: 'androidenterprise.users.generateAuthenticationToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticationTokenSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/availableProductSet',
    describeRoute({
      description:
        'Retrieves the set of products a user is entitled to access. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.users.getAvailableProductSet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductSetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/availableProductSet',
    describeRoute({
      description:
        'Modifies the set of products that a user is entitled to access (referred to as *whitelisted* products). Only products that are approved or products that were previously approved (products with revoked approval) can be whitelisted. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.users.setAvailableProductSet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductSetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ProductSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/deviceAccess',
    describeRoute({
      description:
        'Revokes access to all devices currently provisioned to the user. The user will no longer be able to use the managed Play store on any of their managed devices. This call only works with EMM-managed accounts.',
      operationId: 'androidenterprise.users.revokeDeviceAccess',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices',
    describeRoute({
      description: "Retrieves the IDs of all of a user's devices.",
      operationId: 'androidenterprise.devices.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DevicesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['devices'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId',
    describeRoute({
      description: 'Retrieves the details of a device.',
      operationId: 'androidenterprise.devices.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['devices'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId',
    describeRoute({
      description:
        'Updates the device policy. To ensure the policy is properly enforced, you need to prevent unmanaged accounts from accessing Google Play by setting the allowed_accounts in the managed configuration for the Google Play package. See restrict accounts in Google Play. When provisioning a new device, you should set the device policy using this method before adding the managed Google Play Account to the device, otherwise the policy will not be applied for a short period of time after adding the account to the device.',
      operationId: 'androidenterprise.devices.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['devices'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updateMask: v.string(),
        }),
      ),
    ),
    validator('json', DeviceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/forceReportUpload',
    describeRoute({
      description:
        'Uploads a report containing any changes in app states on the device since the last report was generated. You can call this method up to 3 times every 24 hours for a given device. If you exceed the quota, then the Google Play EMM API returns HTTP 429 Too Many Requests.',
      operationId: 'androidenterprise.devices.forceReportUpload',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['devices'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs',
    describeRoute({
      description: 'Retrieves the details of all apps installed on the specified device.',
      operationId: 'androidenterprise.installs.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstallsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['installs'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    describeRoute({
      description: 'Retrieves details of an installation of an app on a device.',
      operationId: 'androidenterprise.installs.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstallSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['installs'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        installId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    describeRoute({
      description:
        'Requests to install the latest version of an app to a device. If the app is already installed, then it is updated to the latest version if necessary.',
      operationId: 'androidenterprise.installs.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstallSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['installs'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        installId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', InstallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/installs/:installId',
    describeRoute({
      description:
        'Requests to remove an app from a device. A call to get or list will still show the app as installed on the device until it is actually removed.',
      operationId: 'androidenterprise.installs.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['installs'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        installId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice',
    describeRoute({
      description:
        'Lists all the per-device managed configurations for the specified device. Only the ID is set.',
      operationId: 'androidenterprise.managedconfigurationsfordevice.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ManagedConfigurationsForDeviceListResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationsfordevice'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    describeRoute({
      description: 'Retrieves details of a per-device managed configuration.',
      operationId: 'androidenterprise.managedconfigurationsfordevice.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationsfordevice'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        managedConfigurationForDeviceId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    describeRoute({
      description:
        'Adds or updates a per-device managed configuration for an app for the specified device.',
      operationId: 'androidenterprise.managedconfigurationsfordevice.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationsfordevice'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        managedConfigurationForDeviceId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ManagedConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/managedConfigurationsForDevice/:managedConfigurationForDeviceId',
    describeRoute({
      description:
        'Removes a per-device managed configuration for an app for the specified device.',
      operationId: 'androidenterprise.managedconfigurationsfordevice.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationsfordevice'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        managedConfigurationForDeviceId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/state',
    describeRoute({
      description:
        "Retrieves whether a device's access to Google services is enabled or disabled. The device state takes effect only if enforcing EMM policies on Android devices is enabled in the Google Admin Console. Otherwise, the device state is ignored and all devices are allowed access to Google services. This is only supported for Google-managed users.",
      operationId: 'androidenterprise.devices.getState',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceStateSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['devices'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/devices/:deviceId/state',
    describeRoute({
      description:
        "Sets whether a device's access to Google services is enabled or disabled. The device state takes effect only if enforcing EMM policies on Android devices is enabled in the Google Admin Console. Otherwise, the device state is ignored and all devices are allowed access to Google services. This is only supported for Google-managed users.",
      operationId: 'androidenterprise.devices.setState',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceStateSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['devices'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', DeviceStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements',
    describeRoute({
      description:
        'Lists all entitlements for the specified user. Only the ID is set. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.entitlements.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntitlementsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['entitlements'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    describeRoute({
      description:
        'Retrieves details of an entitlement. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.entitlements.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntitlementSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['entitlements'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), entitlementId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    describeRoute({
      description:
        'Adds or updates an entitlement to an app for a user. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.entitlements.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntitlementSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['entitlements'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), entitlementId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          install: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', EntitlementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/entitlements/:entitlementId',
    describeRoute({
      description:
        'Removes an entitlement to an app for a user. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      operationId: 'androidenterprise.entitlements.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['entitlements'],
    }),
    validator(
      'param',
      v.object({ enterpriseId: v.string(), userId: v.string(), entitlementId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser',
    describeRoute({
      description:
        'Lists all the per-user managed configurations for the specified user. Only the ID is set.',
      operationId: 'androidenterprise.managedconfigurationsforuser.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ManagedConfigurationsForUserListResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationsforuser'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    describeRoute({
      description:
        'Retrieves details of a per-user managed configuration for an app for the specified user.',
      operationId: 'androidenterprise.managedconfigurationsforuser.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationsforuser'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        managedConfigurationForUserId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    describeRoute({
      description:
        'Adds or updates the managed configuration settings for an app for the specified user. If you support the Managed configurations iframe, you can apply managed configurations to a user by specifying an mcmId and its associated configuration variables (if any) in the request. Alternatively, all EMMs can apply managed configurations by passing a list of managed properties.',
      operationId: 'androidenterprise.managedconfigurationsforuser.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationsforuser'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        managedConfigurationForUserId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ManagedConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/users/:userId/managedConfigurationsForUser/:managedConfigurationForUserId',
    describeRoute({
      description: 'Removes a per-user managed configuration for an app for the specified user.',
      operationId: 'androidenterprise.managedconfigurationsforuser.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['managedconfigurationsforuser'],
    }),
    validator(
      'param',
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        managedConfigurationForUserId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps',
    describeRoute({
      description: 'Retrieves the details of all web apps for a given enterprise.',
      operationId: 'androidenterprise.webapps.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebAppsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['webapps'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps',
    describeRoute({
      description: 'Creates a new web app for the enterprise.',
      operationId: 'androidenterprise.webapps.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebAppSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['webapps'],
    }),
    validator('param', v.object({ enterpriseId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', WebAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    describeRoute({
      description: 'Gets an existing web app.',
      operationId: 'androidenterprise.webapps.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebAppSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['webapps'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), webAppId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    describeRoute({
      description: 'Updates an existing web app.',
      operationId: 'androidenterprise.webapps.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebAppSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['webapps'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), webAppId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', WebAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/androidenterprise/v1/enterprises/:enterpriseId/webApps/:webAppId',
    describeRoute({
      description: 'Deletes an existing web app.',
      operationId: 'androidenterprise.webapps.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['webapps'],
    }),
    validator('param', v.object({ enterpriseId: v.string(), webAppId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/androidenterprise/v1/permissions/:permissionId',
    describeRoute({
      description:
        'Retrieves details of an Android app permission for display to an enterprise admin.',
      operationId: 'androidenterprise.permissions.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidenterprise'],
          Oauth2c: ['https://www.googleapis.com/auth/androidenterprise'],
        },
      ],
      tags: ['permissions'],
    }),
    validator('param', v.object({ permissionId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          language: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
