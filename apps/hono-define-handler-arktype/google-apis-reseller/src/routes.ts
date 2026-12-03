import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({
  'addressLine1?': type('string').describe(
    "A customer's physical address. An address can be composed of one to three lines. The `addressline2` and `addressLine3` are optional.",
  ),
  'addressLine2?': type('string').describe('Line 2 of the address.'),
  'addressLine3?': type('string').describe('Line 3 of the address.'),
  'contactName?': type('string').describe("The customer contact's name. This is required."),
  'countryCode?': type('string').describe(
    'For `countryCode` information, see the ISO 3166 country code elements. Verify that country is approved for resale of Google products. This property is required when creating a new customer.',
  ),
  'kind?': type('string').describe(
    'Identifies the resource as a customer address. Value: `customers#address`',
  ),
  'locality?': type('string').describe(
    'An example of a `locality` value is the city of `San Francisco`.',
  ),
  'organizationName?': type('string').describe(
    'The company or company division name. This is required.',
  ),
  'postalCode?': type('string').describe(
    'A `postalCode` example is a postal zip code such as `94043`. This property is required when creating a new customer.',
  ),
  'region?': type('string').describe(
    'An example of a `region` value is `CA` for the state of California.',
  ),
}).describe('JSON template for address of a customer.')

export type Address = typeof AddressSchema.infer

export const SeatsSchema = type({
  'kind?': type('string').describe(
    'Identifies the resource as a subscription seat setting. Value: `subscriptions#seats`',
  ),
  'licensedNumberOfSeats?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Read-only field containing the current number of users that are assigned a license for the product defined in `skuId`. This field's value is equivalent to the numerical count of users returned by the Enterprise License Manager API method: [`listForProductAndSku`](/admin-sdk/licensing/v1/reference/licenseAssignments/listForProductAndSku).",
  ),
  'maximumNumberOfSeats?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "This is a required property and is exclusive to subscriptions with `FLEXIBLE` or `TRIAL` plans. This property sets the maximum number of licensed users allowed on a subscription. This quantity can be increased up to the maximum limit defined in the reseller's contract. The minimum quantity is the current number of users in the customer account. *Note: *G Suite subscriptions automatically assign a license to every user.",
  ),
  'numberOfSeats?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This is a required property and is exclusive to subscriptions with `ANNUAL_MONTHLY_PAY` and `ANNUAL_YEARLY_PAY` plans. This property sets the maximum number of licenses assignable to users on a subscription. The reseller can add more licenses, but once set, the `numberOfSeats` cannot be reduced until renewal. The reseller is invoiced based on the `numberOfSeats` value regardless of how many of these user licenses are assigned. *Note: *Google Workspace subscriptions automatically assign a license to every user.',
  ),
}).describe('JSON template for subscription seats.')

export type Seats = typeof SeatsSchema.infer

export const ChangePlanRequestSchema = type({
  'dealCode?': type('string').describe(
    'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `changePlan` request in order to receive discounted rate. This property is optional. If a deal code has already been added to a subscription, this property may be left empty and the existing discounted rate will still apply (if not empty, only provide the deal code that is already present on the subscription). If a deal code has never been added to a subscription and this property is left blank, regular pricing will apply.',
  ),
  'kind?': type('string').describe(
    'Identifies the resource as a subscription change plan request. Value: `subscriptions#changePlanRequest`',
  ),
  'planName?': type('string').describe(
    "The `planName` property is required. This is the name of the subscription's payment plan. For more information about the Google payment plans, see API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` - The annual commitment plan with monthly payments *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` - The annual commitment plan with yearly payments - `FLEXIBLE` - The flexible plan - `TRIAL` - The 30-day free trial plan ",
  ),
  'purchaseOrderId?': type('string').describe(
    'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
  ),
  'seats?': SeatsSchema.describe(
    'This is a required property. The seats property is the number of user seat licenses.',
  ),
}).describe('JSON template for the ChangePlan rpc request.')

export type ChangePlanRequest = typeof ChangePlanRequestSchema.infer

export const PrimaryAdminSchema = type({
  'primaryEmail?': type('string').describe(
    "The business email of the primary administrator of the customer. The email verification link is sent to this email address at the time of customer creation. Primary administrators have access to the customer's Admin Console, including the ability to invite and evict users and manage the administrative needs of the customer.",
  ),
}).describe('JSON template for primary admin in case of TEAM customers')

export type PrimaryAdmin = typeof PrimaryAdminSchema.infer

export const CustomerSchema = type({
  'alternateEmail?': type('string').describe(
    'Like the "Customer email" in the reseller tools, this email is the secondary contact used if something happens to the customer\'s service such as service outage or a security issue. This property is required when creating a new "domain" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a "team" customer.',
  ),
  'customerDomain?': type('string').describe(
    "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
  ),
  'customerDomainVerified?': type('boolean').describe(
    "Whether the customer's primary domain has been verified.",
  ),
  'customerId?': type('string').describe(
    'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
  ),
  'customerType?': type("'customerTypeUnspecified' | 'domain' | 'team'").describe(
    'Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).',
  ),
  'kind?': type('string').describe(
    'Identifies the resource as a customer. Value: `reseller#customer`',
  ),
  'phoneNumber?': type('string').describe(
    'Customer contact phone number. Must start with "+" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, "123". This field is silently ignored if invalid.',
  ),
  'postalAddress?': AddressSchema.describe(
    "A customer's address information. Each field has a limit of 255 charcters.",
  ),
  'primaryAdmin?': PrimaryAdminSchema.describe(
    'The first admin details of the customer, present in case of TEAM customer.',
  ),
  'resourceUiUrl?': type('string').describe(
    "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
  ),
}).describe(
  "When a Google customer's account is registered with a reseller, the customer's subscriptions for Google services are managed by this reseller. A customer is described by a primary domain name and a physical address.",
)

export type Customer = typeof CustomerSchema.infer

export const RenewalSettingsSchema = type({
  'kind?': type('string').describe(
    'Identifies the resource as a subscription renewal setting. Value: `subscriptions#renewalSettings`',
  ),
  'renewalType?': type('string').describe(
    'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center. When renewing a subscription, the `renewalType` is a required property.',
  ),
}).describe('JSON template for a subscription renewal settings.')

export type RenewalSettings = typeof RenewalSettingsSchema.infer

export const ResellernotifyGetwatchdetailsResponseSchema = type({
  'serviceAccountEmailAddresses?': type('string[]').describe(
    'List of registered service accounts.',
  ),
  'topicName?': type('string').describe('Topic name of the PubSub'),
}).describe('JSON template for resellernotify getwatchdetails response.')

export type ResellernotifyGetwatchdetailsResponse =
  typeof ResellernotifyGetwatchdetailsResponseSchema.infer

export const ResellernotifyResourceSchema = type({
  'topicName?': type('string').describe('Topic name of the PubSub'),
}).describe('JSON template for resellernotify response.')

export type ResellernotifyResource = typeof ResellernotifyResourceSchema.infer

export const SubscriptionSchema = type({
  'billingMethod?': type('string').describe(
    'Read-only field that returns the current billing method for a subscription.',
  ),
  'creationTime?': type('string').describe(
    'The `creationTime` property is the date when subscription was created. It is in milliseconds using the Epoch format. See an example Epoch converter.',
  ),
  'customerDomain?': type('string').describe('Primary domain name of the customer'),
  'customerId?': type('string').describe(
    'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
  ),
  'dealCode?': type('string').describe(
    'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `insert` requests in order to receive discounted rate. This property is optional, regular pricing applies if left empty.',
  ),
  'kind?': type('string').describe(
    'Identifies the resource as a Subscription. Value: `reseller#subscription`',
  ),
  'plan?': type({
    'commitmentInterval?': type({
      'endTime?': type('string').describe(
        "An annual commitment plan's interval's `endTime` in milliseconds using the UNIX Epoch format. See an example Epoch converter.",
      ),
      'startTime?': type('string').describe(
        "An annual commitment plan's interval's `startTime` in milliseconds using UNIX Epoch format. See an example Epoch converter.",
      ),
    }).describe(
      "In this version of the API, annual commitment plan's interval is one year. *Note: *When `billingMethod` value is `OFFLINE`, the subscription property object `plan.commitmentInterval` is omitted in all API responses. ",
    ),
    'isCommitmentPlan?': type('boolean').describe(
      "The `isCommitmentPlan` property's boolean value identifies the plan as an annual commitment plan: - `true` — The subscription's plan is an annual commitment plan. - `false` — The plan is not an annual commitment plan. ",
    ),
    'planName?': type('string').describe(
      "The `planName` property is required. This is the name of the subscription's plan. For more information about the Google payment plans, see the API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` — The annual commitment plan with monthly payments. *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` — The annual commitment plan with yearly payments - `FLEXIBLE` — The flexible plan - `TRIAL` — The 30-day free trial plan. A subscription in trial will be suspended after the 30th free day if no payment plan is assigned. Calling `changePlan` will assign a payment plan to a trial but will not activate the plan. A trial will automatically begin its assigned payment plan after its 30th free day or immediately after calling `startPaidService`. - `FREE` — The free plan is exclusive to the Cloud Identity SKU and does not incur any billing. ",
    ),
  }).describe(
    'The `plan` property is required. In this version of the API, the G Suite plans are the flexible plan, annual commitment plan, and the 30-day free trial plan. For more information about the API"s payment plans, see the API concepts.',
  ),
  'purchaseOrderId?': type('string').describe(
    'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
  ),
  'renewalSettings?': RenewalSettingsSchema.describe(
    'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center.',
  ),
  'resourceUiUrl?': type('string').describe(
    "URL to customer's Subscriptions page in the Admin console. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task using the Subscriptions page in the Admin console.",
  ),
  'seats?': SeatsSchema.describe(
    'This is a required property. The number and limit of user seat licenses in the plan.',
  ),
  'skuId?': type('string').describe(
    "A required property. The `skuId` is a unique system identifier for a product's SKU assigned to a customer in the subscription. For products and SKUs available in this version of the API, see Product and SKU IDs.",
  ),
  'skuName?': type('string').describe(
    "Read-only external display name for a product's SKU assigned to a customer in the subscription. SKU names are subject to change at Google's discretion. For products and SKUs available in this version of the API, see Product and SKU IDs.",
  ),
  'status?': type('string').describe('This is an optional property.'),
  'subscriptionId?': type('string').describe(
    'The `subscriptionId` is the subscription identifier and is unique for each customer. This is a required property. Since a `subscriptionId` changes when a subscription is updated, we recommend not using this ID as a key for persistent data. Use the `subscriptionId` as described in retrieve all reseller subscriptions.',
  ),
  'suspensionReasons?': type('string[]').describe(
    "Read-only field containing an enumerable of all the current suspension reasons for a subscription. It is possible for a subscription to have many concurrent, overlapping suspension reasons. A subscription's `STATUS` is `SUSPENDED` until all pending suspensions are removed. Possible options include: - `PENDING_TOS_ACCEPTANCE` - The customer has not logged in and accepted the G Suite Resold Terms of Services. - `RENEWAL_WITH_TYPE_CANCEL` - The customer's commitment ended and their service was cancelled at the end of their term. - `RESELLER_INITIATED` - A manual suspension invoked by a Reseller. - `TRIAL_ENDED` - The customer's trial expired without a plan selected. - `OTHER` - The customer is suspended for an internal Google reason (e.g. abuse or otherwise). ",
  ),
  'transferInfo?': type({
    'currentLegacySkuId?': type('string').describe(
      'The `skuId` of the current resold subscription. This is populated only when the customer has a subscription with a legacy SKU and the subscription resource is populated with the `skuId` of the SKU recommended for the transfer.',
    ),
    'minimumTransferableSeats?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'When inserting a subscription, this is the minimum number of seats listed in the transfer order for this product. For example, if the customer has 20 users, the reseller cannot place a transfer order of 15 seats. The minimum is 20 seats.',
    ),
    'transferabilityExpirationTime?': type('string').describe(
      'The time when transfer token or intent to transfer will expire. The time is in milliseconds using UNIX Epoch format.',
    ),
  }).describe(
    'Read-only transfer related information for the subscription. For more information, see retrieve transferable subscriptions for a customer.',
  ),
  'trialSettings?': type({
    'isInTrial?': type('boolean').describe(
      "Determines if a subscription's plan is in a 30-day free trial or not: - `true` — The plan is in trial. - `false` — The plan is not in trial. ",
    ),
    'trialEndTime?': type('string').describe(
      'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example Epoch converter.',
    ),
  }).describe(
    'The G Suite annual commitment and flexible payment plans can be in a 30-day free trial. For more information, see the API concepts.',
  ),
}).describe('JSON template for a subscription.')

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionsSchema = type({
  'kind?': type('string').describe(
    'Identifies the resource as a collection of subscriptions. Value: reseller#subscriptions',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
  'subscriptions?': type(SubscriptionSchema)
    .array()
    .describe('The subscriptions in this page of results.'),
}).describe(
  "A subscription manages the relationship of a Google customer's payment plan with a product's SKU, user licenses, 30-day free trial status, and renewal options. A primary role of a reseller is to manage the Google customer's subscriptions.",
)

export type Subscriptions = typeof SubscriptionsSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/apps.order': 'Manage users on your domain',
        'https://www.googleapis.com/auth/apps.order.readonly': 'Manage users on your domain',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/apps.order': 'Manage users on your domain',
        'https://www.googleapis.com/auth/apps.order.readonly': 'Manage users on your domain',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postAppsResellerV1CustomersHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'customerAuthToken?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomerSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const getAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const putAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomerSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const patchAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomerSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const postAppsResellerV1CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'customerAuthToken?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler(
  {
    param: { '~standard': type({ customerId: 'string', subscriptionId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': SubscriptionSchema['~standard'] },
  },
)

export const deleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', subscriptionId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        deletionType: "'deletion_type_undefined' | 'cancel' | 'transfer_to_direct'",
      })['~standard'],
    },
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', subscriptionId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', subscriptionId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': ChangePlanRequestSchema['~standard'] },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', subscriptionId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': RenewalSettingsSchema['~standard'] },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', subscriptionId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': SeatsSchema['~standard'] },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', subscriptionId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', subscriptionId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const getAppsResellerV1ResellernotifyGetwatchdetailsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ResellernotifyGetwatchdetailsResponseSchema['~standard'] },
})

export const postAppsResellerV1ResellernotifyRegisterHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'serviceAccountEmailAddress?': 'string',
    })['~standard'],
  },
  response: { '~standard': ResellernotifyResourceSchema['~standard'] },
})

export const postAppsResellerV1ResellernotifyUnregisterHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'serviceAccountEmailAddress?': 'string',
    })['~standard'],
  },
  response: { '~standard': ResellernotifyResourceSchema['~standard'] },
})

export const getAppsResellerV1SubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'customerAuthToken?': 'string',
      'customerId?': 'string',
      'customerNamePrefix?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SubscriptionsSchema['~standard'] },
})
