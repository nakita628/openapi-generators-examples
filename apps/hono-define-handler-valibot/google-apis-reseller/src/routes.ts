import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.object({
    addressLine1: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A customer's physical address. An address can be composed of one to three lines. The `addressline2` and `addressLine3` are optional.",
        ),
      ),
    ),
    addressLine2: v.optional(v.pipe(v.string(), v.description('Line 2 of the address.'))),
    addressLine3: v.optional(v.pipe(v.string(), v.description('Line 3 of the address.'))),
    contactName: v.optional(
      v.pipe(v.string(), v.description("The customer contact's name. This is required.")),
    ),
    countryCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For `countryCode` information, see the ISO 3166 country code elements. Verify that country is approved for resale of Google products. This property is required when creating a new customer.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'customers#address'),
      v.description('Identifies the resource as a customer address. Value: `customers#address`'),
    ),
    locality: v.optional(
      v.pipe(
        v.string(),
        v.description('An example of a `locality` value is the city of `San Francisco`.'),
      ),
    ),
    organizationName: v.optional(
      v.pipe(v.string(), v.description('The company or company division name. This is required.')),
    ),
    postalCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A `postalCode` example is a postal zip code such as `94043`. This property is required when creating a new customer.',
        ),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description('An example of a `region` value is `CA` for the state of California.'),
      ),
    ),
  }),
  v.description('JSON template for address of a customer.'),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const SeatsSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.optional(v.string(), 'subscriptions#seats'),
      v.description(
        'Identifies the resource as a subscription seat setting. Value: `subscriptions#seats`',
      ),
    ),
    licensedNumberOfSeats: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Read-only field containing the current number of users that are assigned a license for the product defined in `skuId`. This field's value is equivalent to the numerical count of users returned by the Enterprise License Manager API method: [`listForProductAndSku`](/admin-sdk/licensing/v1/reference/licenseAssignments/listForProductAndSku).",
        ),
      ),
    ),
    maximumNumberOfSeats: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "This is a required property and is exclusive to subscriptions with `FLEXIBLE` or `TRIAL` plans. This property sets the maximum number of licensed users allowed on a subscription. This quantity can be increased up to the maximum limit defined in the reseller's contract. The minimum quantity is the current number of users in the customer account. *Note: *G Suite subscriptions automatically assign a license to every user.",
        ),
      ),
    ),
    numberOfSeats: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'This is a required property and is exclusive to subscriptions with `ANNUAL_MONTHLY_PAY` and `ANNUAL_YEARLY_PAY` plans. This property sets the maximum number of licenses assignable to users on a subscription. The reseller can add more licenses, but once set, the `numberOfSeats` cannot be reduced until renewal. The reseller is invoiced based on the `numberOfSeats` value regardless of how many of these user licenses are assigned. *Note: *Google Workspace subscriptions automatically assign a license to every user.',
        ),
      ),
    ),
  }),
  v.description('JSON template for subscription seats.'),
)

export type Seats = v.InferOutput<typeof SeatsSchema>

export const ChangePlanRequestSchema = v.pipe(
  v.object({
    dealCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `changePlan` request in order to receive discounted rate. This property is optional. If a deal code has already been added to a subscription, this property may be left empty and the existing discounted rate will still apply (if not empty, only provide the deal code that is already present on the subscription). If a deal code has never been added to a subscription and this property is left blank, regular pricing will apply.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'subscriptions#changePlanRequest'),
      v.description(
        'Identifies the resource as a subscription change plan request. Value: `subscriptions#changePlanRequest`',
      ),
    ),
    planName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The `planName` property is required. This is the name of the subscription's payment plan. For more information about the Google payment plans, see API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` - The annual commitment plan with monthly payments *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` - The annual commitment plan with yearly payments - `FLEXIBLE` - The flexible plan - `TRIAL` - The 30-day free trial plan ",
        ),
      ),
    ),
    purchaseOrderId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
        ),
      ),
    ),
    seats: v.optional(
      v.pipe(
        SeatsSchema,
        v.description(
          'This is a required property. The seats property is the number of user seat licenses.',
        ),
      ),
    ),
  }),
  v.description('JSON template for the ChangePlan rpc request.'),
)

export type ChangePlanRequest = v.InferOutput<typeof ChangePlanRequestSchema>

export const PrimaryAdminSchema = v.pipe(
  v.partial(
    v.object({
      primaryEmail: v.pipe(
        v.string(),
        v.description(
          "The business email of the primary administrator of the customer. The email verification link is sent to this email address at the time of customer creation. Primary administrators have access to the customer's Admin Console, including the ability to invite and evict users and manage the administrative needs of the customer.",
        ),
      ),
    }),
  ),
  v.description('JSON template for primary admin in case of TEAM customers'),
)

export type PrimaryAdmin = v.InferOutput<typeof PrimaryAdminSchema>

export const CustomerSchema = v.pipe(
  v.object({
    alternateEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Like the "Customer email" in the reseller tools, this email is the secondary contact used if something happens to the customer\'s service such as service outage or a security issue. This property is required when creating a new "domain" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a "team" customer.',
        ),
      ),
    ),
    customerDomain: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
        ),
      ),
    ),
    customerDomainVerified: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Whether the customer's primary domain has been verified."),
      ),
    ),
    customerId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
        ),
      ),
    ),
    customerType: v.optional(
      v.pipe(
        v.picklist(['customerTypeUnspecified', 'domain', 'team']),
        v.description(
          'Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'reseller#customer'),
      v.description('Identifies the resource as a customer. Value: `reseller#customer`'),
    ),
    phoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Customer contact phone number. Must start with "+" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, "123". This field is silently ignored if invalid.',
        ),
      ),
    ),
    postalAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description("A customer's address information. Each field has a limit of 255 charcters."),
      ),
    ),
    primaryAdmin: v.optional(
      v.pipe(
        PrimaryAdminSchema,
        v.description('The first admin details of the customer, present in case of TEAM customer.'),
      ),
    ),
    resourceUiUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
        ),
      ),
    ),
  }),
  v.description(
    "When a Google customer's account is registered with a reseller, the customer's subscriptions for Google services are managed by this reseller. A customer is described by a primary domain name and a physical address.",
  ),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const RenewalSettingsSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.optional(v.string(), 'subscriptions#renewalSettings'),
      v.description(
        'Identifies the resource as a subscription renewal setting. Value: `subscriptions#renewalSettings`',
      ),
    ),
    renewalType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center. When renewing a subscription, the `renewalType` is a required property.',
        ),
      ),
    ),
  }),
  v.description('JSON template for a subscription renewal settings.'),
)

export type RenewalSettings = v.InferOutput<typeof RenewalSettingsSchema>

export const ResellernotifyGetwatchdetailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      serviceAccountEmailAddresses: v.pipe(
        v.array(v.string()),
        v.description('List of registered service accounts.'),
      ),
      topicName: v.pipe(v.string(), v.description('Topic name of the PubSub')),
    }),
  ),
  v.description('JSON template for resellernotify getwatchdetails response.'),
)

export type ResellernotifyGetwatchdetailsResponse = v.InferOutput<
  typeof ResellernotifyGetwatchdetailsResponseSchema
>

export const ResellernotifyResourceSchema = v.pipe(
  v.partial(v.object({ topicName: v.pipe(v.string(), v.description('Topic name of the PubSub')) })),
  v.description('JSON template for resellernotify response.'),
)

export type ResellernotifyResource = v.InferOutput<typeof ResellernotifyResourceSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    billingMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Read-only field that returns the current billing method for a subscription.',
        ),
      ),
    ),
    creationTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `creationTime` property is the date when subscription was created. It is in milliseconds using the Epoch format. See an example Epoch converter.',
        ),
      ),
    ),
    customerDomain: v.optional(
      v.pipe(v.string(), v.description('Primary domain name of the customer')),
    ),
    customerId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
        ),
      ),
    ),
    dealCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `insert` requests in order to receive discounted rate. This property is optional, regular pricing applies if left empty.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'reseller#subscription'),
      v.description('Identifies the resource as a Subscription. Value: `reseller#subscription`'),
    ),
    plan: v.optional(
      v.pipe(
        v.partial(
          v.object({
            commitmentInterval: v.pipe(
              v.partial(
                v.object({
                  endTime: v.pipe(
                    v.string(),
                    v.description(
                      "An annual commitment plan's interval's `endTime` in milliseconds using the UNIX Epoch format. See an example Epoch converter.",
                    ),
                  ),
                  startTime: v.pipe(
                    v.string(),
                    v.description(
                      "An annual commitment plan's interval's `startTime` in milliseconds using UNIX Epoch format. See an example Epoch converter.",
                    ),
                  ),
                }),
              ),
              v.description(
                "In this version of the API, annual commitment plan's interval is one year. *Note: *When `billingMethod` value is `OFFLINE`, the subscription property object `plan.commitmentInterval` is omitted in all API responses. ",
              ),
            ),
            isCommitmentPlan: v.pipe(
              v.boolean(),
              v.description(
                "The `isCommitmentPlan` property's boolean value identifies the plan as an annual commitment plan: - `true` — The subscription's plan is an annual commitment plan. - `false` — The plan is not an annual commitment plan. ",
              ),
            ),
            planName: v.pipe(
              v.string(),
              v.description(
                "The `planName` property is required. This is the name of the subscription's plan. For more information about the Google payment plans, see the API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` — The annual commitment plan with monthly payments. *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` — The annual commitment plan with yearly payments - `FLEXIBLE` — The flexible plan - `TRIAL` — The 30-day free trial plan. A subscription in trial will be suspended after the 30th free day if no payment plan is assigned. Calling `changePlan` will assign a payment plan to a trial but will not activate the plan. A trial will automatically begin its assigned payment plan after its 30th free day or immediately after calling `startPaidService`. - `FREE` — The free plan is exclusive to the Cloud Identity SKU and does not incur any billing. ",
              ),
            ),
          }),
        ),
        v.description(
          'The `plan` property is required. In this version of the API, the G Suite plans are the flexible plan, annual commitment plan, and the 30-day free trial plan. For more information about the API"s payment plans, see the API concepts.',
        ),
      ),
    ),
    purchaseOrderId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
        ),
      ),
    ),
    renewalSettings: v.optional(
      v.pipe(
        RenewalSettingsSchema,
        v.description(
          'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center.',
        ),
      ),
    ),
    resourceUiUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "URL to customer's Subscriptions page in the Admin console. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task using the Subscriptions page in the Admin console.",
        ),
      ),
    ),
    seats: v.optional(
      v.pipe(
        SeatsSchema,
        v.description(
          'This is a required property. The number and limit of user seat licenses in the plan.',
        ),
      ),
    ),
    skuId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A required property. The `skuId` is a unique system identifier for a product's SKU assigned to a customer in the subscription. For products and SKUs available in this version of the API, see Product and SKU IDs.",
        ),
      ),
    ),
    skuName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Read-only external display name for a product's SKU assigned to a customer in the subscription. SKU names are subject to change at Google's discretion. For products and SKUs available in this version of the API, see Product and SKU IDs.",
        ),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('This is an optional property.'))),
    subscriptionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `subscriptionId` is the subscription identifier and is unique for each customer. This is a required property. Since a `subscriptionId` changes when a subscription is updated, we recommend not using this ID as a key for persistent data. Use the `subscriptionId` as described in retrieve all reseller subscriptions.',
        ),
      ),
    ),
    suspensionReasons: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Read-only field containing an enumerable of all the current suspension reasons for a subscription. It is possible for a subscription to have many concurrent, overlapping suspension reasons. A subscription's `STATUS` is `SUSPENDED` until all pending suspensions are removed. Possible options include: - `PENDING_TOS_ACCEPTANCE` - The customer has not logged in and accepted the G Suite Resold Terms of Services. - `RENEWAL_WITH_TYPE_CANCEL` - The customer's commitment ended and their service was cancelled at the end of their term. - `RESELLER_INITIATED` - A manual suspension invoked by a Reseller. - `TRIAL_ENDED` - The customer's trial expired without a plan selected. - `OTHER` - The customer is suspended for an internal Google reason (e.g. abuse or otherwise). ",
        ),
      ),
    ),
    transferInfo: v.optional(
      v.pipe(
        v.partial(
          v.object({
            currentLegacySkuId: v.pipe(
              v.string(),
              v.description(
                'The `skuId` of the current resold subscription. This is populated only when the customer has a subscription with a legacy SKU and the subscription resource is populated with the `skuId` of the SKU recommended for the transfer.',
              ),
            ),
            minimumTransferableSeats: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'When inserting a subscription, this is the minimum number of seats listed in the transfer order for this product. For example, if the customer has 20 users, the reseller cannot place a transfer order of 15 seats. The minimum is 20 seats.',
              ),
            ),
            transferabilityExpirationTime: v.pipe(
              v.string(),
              v.description(
                'The time when transfer token or intent to transfer will expire. The time is in milliseconds using UNIX Epoch format.',
              ),
            ),
          }),
        ),
        v.description(
          'Read-only transfer related information for the subscription. For more information, see retrieve transferable subscriptions for a customer.',
        ),
      ),
    ),
    trialSettings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            isInTrial: v.pipe(
              v.boolean(),
              v.description(
                "Determines if a subscription's plan is in a 30-day free trial or not: - `true` — The plan is in trial. - `false` — The plan is not in trial. ",
              ),
            ),
            trialEndTime: v.pipe(
              v.string(),
              v.description(
                'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example Epoch converter.',
              ),
            ),
          }),
        ),
        v.description(
          'The G Suite annual commitment and flexible payment plans can be in a 30-day free trial. For more information, see the API concepts.',
        ),
      ),
    ),
  }),
  v.description('JSON template for a subscription.'),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionsSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.optional(v.string(), 'reseller#subscriptions'),
      v.description(
        'Identifies the resource as a collection of subscriptions. Value: reseller#subscriptions',
      ),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
    subscriptions: v.optional(
      v.pipe(
        v.array(SubscriptionSchema),
        v.description('The subscriptions in this page of results.'),
      ),
    ),
  }),
  v.description(
    "A subscription manages the relationship of a Google customer's payment plan with a product's SKU, user licenses, 30-day free trial status, and renewal options. A primary role of a reseller is to manage the Google customer's subscriptions.",
  ),
)

export type Subscriptions = v.InferOutput<typeof SubscriptionsSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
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
      customerAuthToken: v.string(),
    }),
  ),
  json: CustomerSchema,
  response: CustomerSchema,
})

export const getAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  query: v.partial(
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
  response: CustomerSchema,
})

export const putAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  query: v.partial(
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
  json: CustomerSchema,
  response: CustomerSchema,
})

export const patchAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  query: v.partial(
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
  json: CustomerSchema,
  response: CustomerSchema,
})

export const postAppsResellerV1CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  query: v.partial(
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
      customerAuthToken: v.string(),
    }),
  ),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler(
  {
    param: v.object({ customerId: v.string(), subscriptionId: v.string() }),
    query: v.partial(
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
    response: SubscriptionSchema,
  },
)

export const deleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), subscriptionId: v.string() }),
    query: v.object({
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
      deletionType: v.picklist(['deletion_type_undefined', 'cancel', 'transfer_to_direct']),
    }),
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), subscriptionId: v.string() }),
    query: v.partial(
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
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), subscriptionId: v.string() }),
    query: v.partial(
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
    json: ChangePlanRequestSchema,
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), subscriptionId: v.string() }),
    query: v.partial(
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
    json: RenewalSettingsSchema,
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), subscriptionId: v.string() }),
    query: v.partial(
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
    json: SeatsSchema,
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), subscriptionId: v.string() }),
    query: v.partial(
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
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), subscriptionId: v.string() }),
    query: v.partial(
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
    response: SubscriptionSchema,
  })

export const getAppsResellerV1ResellernotifyGetwatchdetailsHandler = defineHandler({
  query: v.partial(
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
  response: ResellernotifyGetwatchdetailsResponseSchema,
})

export const postAppsResellerV1ResellernotifyRegisterHandler = defineHandler({
  query: v.partial(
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
      serviceAccountEmailAddress: v.string(),
    }),
  ),
  response: ResellernotifyResourceSchema,
})

export const postAppsResellerV1ResellernotifyUnregisterHandler = defineHandler({
  query: v.partial(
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
      serviceAccountEmailAddress: v.string(),
    }),
  ),
  response: ResellernotifyResourceSchema,
})

export const getAppsResellerV1SubscriptionsHandler = defineHandler({
  query: v.partial(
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
      customerAuthToken: v.string(),
      customerId: v.string(),
      customerNamePrefix: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SubscriptionsSchema,
})
