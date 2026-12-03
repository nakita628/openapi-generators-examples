import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.Struct({
  addressLine1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A customer's physical address. An address can be composed of one to three lines. The `addressline2` and `addressLine3` are optional.",
    }),
  ),
  addressLine2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Line 2 of the address.' }),
  ),
  addressLine3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Line 3 of the address.' }),
  ),
  contactName: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer contact's name. This is required." }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For `countryCode` information, see the ISO 3166 country code elements. Verify that country is approved for resale of Google products. This property is required when creating a new customer.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('customers#address')),
  ).annotate({
    description: 'Identifies the resource as a customer address. Value: `customers#address`',
  }),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An example of a `locality` value is the city of `San Francisco`.',
    }),
  ),
  organizationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company or company division name. This is required.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A `postalCode` example is a postal zip code such as `94043`. This property is required when creating a new customer.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An example of a `region` value is `CA` for the state of California.',
    }),
  ),
}).annotate({ description: 'JSON template for address of a customer.' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const SeatsSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('subscriptions#seats')),
  ).annotate({
    description:
      'Identifies the resource as a subscription seat setting. Value: `subscriptions#seats`',
  }),
  licensedNumberOfSeats: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Read-only field containing the current number of users that are assigned a license for the product defined in `skuId`. This field's value is equivalent to the numerical count of users returned by the Enterprise License Manager API method: [`listForProductAndSku`](/admin-sdk/licensing/v1/reference/licenseAssignments/listForProductAndSku).",
    }),
  ),
  maximumNumberOfSeats: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "This is a required property and is exclusive to subscriptions with `FLEXIBLE` or `TRIAL` plans. This property sets the maximum number of licensed users allowed on a subscription. This quantity can be increased up to the maximum limit defined in the reseller's contract. The minimum quantity is the current number of users in the customer account. *Note: *G Suite subscriptions automatically assign a license to every user.",
    }),
  ),
  numberOfSeats: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This is a required property and is exclusive to subscriptions with `ANNUAL_MONTHLY_PAY` and `ANNUAL_YEARLY_PAY` plans. This property sets the maximum number of licenses assignable to users on a subscription. The reseller can add more licenses, but once set, the `numberOfSeats` cannot be reduced until renewal. The reseller is invoiced based on the `numberOfSeats` value regardless of how many of these user licenses are assigned. *Note: *Google Workspace subscriptions automatically assign a license to every user.',
    }),
  ),
}).annotate({ description: 'JSON template for subscription seats.' })

export type Seats = Schema.Schema.Type<typeof SeatsSchema>

export const ChangePlanRequestSchema = Schema.Struct({
  dealCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `changePlan` request in order to receive discounted rate. This property is optional. If a deal code has already been added to a subscription, this property may be left empty and the existing discounted rate will still apply (if not empty, only provide the deal code that is already present on the subscription). If a deal code has never been added to a subscription and this property is left blank, regular pricing will apply.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('subscriptions#changePlanRequest')),
  ).annotate({
    description:
      'Identifies the resource as a subscription change plan request. Value: `subscriptions#changePlanRequest`',
  }),
  planName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The `planName` property is required. This is the name of the subscription's payment plan. For more information about the Google payment plans, see API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` - The annual commitment plan with monthly payments *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` - The annual commitment plan with yearly payments - `FLEXIBLE` - The flexible plan - `TRIAL` - The 30-day free trial plan ",
    }),
  ),
  purchaseOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
    }),
  ),
  seats: Schema.optionalKey(
    SeatsSchema.annotate({
      description:
        'This is a required property. The seats property is the number of user seat licenses.',
    }),
  ),
}).annotate({ description: 'JSON template for the ChangePlan rpc request.' })

export type ChangePlanRequest = Schema.Schema.Type<typeof ChangePlanRequestSchema>

export const PrimaryAdminSchema = Schema.Struct({
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The business email of the primary administrator of the customer. The email verification link is sent to this email address at the time of customer creation. Primary administrators have access to the customer's Admin Console, including the ability to invite and evict users and manage the administrative needs of the customer.",
    }),
  ),
}).annotate({ description: 'JSON template for primary admin in case of TEAM customers' })

export type PrimaryAdmin = Schema.Schema.Type<typeof PrimaryAdminSchema>

export const CustomerSchema = Schema.Struct({
  alternateEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Like the "Customer email" in the reseller tools, this email is the secondary contact used if something happens to the customer\'s service such as service outage or a security issue. This property is required when creating a new "domain" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a "team" customer.',
    }),
  ),
  customerDomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
    }),
  ),
  customerDomainVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the customer's primary domain has been verified.",
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
    }),
  ),
  customerType: Schema.optionalKey(
    Schema.Literals(['customerTypeUnspecified', 'domain', 'team']).annotate({
      description:
        'Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('reseller#customer')),
  ).annotate({ description: 'Identifies the resource as a customer. Value: `reseller#customer`' }),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Customer contact phone number. Must start with "+" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, "123". This field is silently ignored if invalid.',
    }),
  ),
  postalAddress: Schema.optionalKey(
    AddressSchema.annotate({
      description: "A customer's address information. Each field has a limit of 255 charcters.",
    }),
  ),
  primaryAdmin: Schema.optionalKey(
    PrimaryAdminSchema.annotate({
      description: 'The first admin details of the customer, present in case of TEAM customer.',
    }),
  ),
  resourceUiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
    }),
  ),
}).annotate({
  description:
    "When a Google customer's account is registered with a reseller, the customer's subscriptions for Google services are managed by this reseller. A customer is described by a primary domain name and a physical address.",
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const RenewalSettingsSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('subscriptions#renewalSettings')),
  ).annotate({
    description:
      'Identifies the resource as a subscription renewal setting. Value: `subscriptions#renewalSettings`',
  }),
  renewalType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center. When renewing a subscription, the `renewalType` is a required property.',
    }),
  ),
}).annotate({ description: 'JSON template for a subscription renewal settings.' })

export type RenewalSettings = Schema.Schema.Type<typeof RenewalSettingsSchema>

export const ResellernotifyGetwatchdetailsResponseSchema = Schema.Struct({
  serviceAccountEmailAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of registered service accounts.' }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Topic name of the PubSub' }),
  ),
}).annotate({ description: 'JSON template for resellernotify getwatchdetails response.' })

export type ResellernotifyGetwatchdetailsResponse = Schema.Schema.Type<
  typeof ResellernotifyGetwatchdetailsResponseSchema
>

export const ResellernotifyResourceSchema = Schema.Struct({
  topicName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Topic name of the PubSub' }),
  ),
}).annotate({ description: 'JSON template for resellernotify response.' })

export type ResellernotifyResource = Schema.Schema.Type<typeof ResellernotifyResourceSchema>

export const SubscriptionSchema = Schema.Struct({
  billingMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Read-only field that returns the current billing method for a subscription.',
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `creationTime` property is the date when subscription was created. It is in milliseconds using the Epoch format. See an example Epoch converter.',
    }),
  ),
  customerDomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Primary domain name of the customer' }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
    }),
  ),
  dealCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `insert` requests in order to receive discounted rate. This property is optional, regular pricing applies if left empty.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('reseller#subscription')),
  ).annotate({
    description: 'Identifies the resource as a Subscription. Value: `reseller#subscription`',
  }),
  plan: Schema.optionalKey(
    Schema.Struct({
      commitmentInterval: Schema.optionalKey(
        Schema.Struct({
          endTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An annual commitment plan's interval's `endTime` in milliseconds using the UNIX Epoch format. See an example Epoch converter.",
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An annual commitment plan's interval's `startTime` in milliseconds using UNIX Epoch format. See an example Epoch converter.",
            }),
          ),
        }).annotate({
          description:
            "In this version of the API, annual commitment plan's interval is one year. *Note: *When `billingMethod` value is `OFFLINE`, the subscription property object `plan.commitmentInterval` is omitted in all API responses. ",
        }),
      ),
      isCommitmentPlan: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "The `isCommitmentPlan` property's boolean value identifies the plan as an annual commitment plan: - `true` — The subscription's plan is an annual commitment plan. - `false` — The plan is not an annual commitment plan. ",
        }),
      ),
      planName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The `planName` property is required. This is the name of the subscription's plan. For more information about the Google payment plans, see the API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` — The annual commitment plan with monthly payments. *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` — The annual commitment plan with yearly payments - `FLEXIBLE` — The flexible plan - `TRIAL` — The 30-day free trial plan. A subscription in trial will be suspended after the 30th free day if no payment plan is assigned. Calling `changePlan` will assign a payment plan to a trial but will not activate the plan. A trial will automatically begin its assigned payment plan after its 30th free day or immediately after calling `startPaidService`. - `FREE` — The free plan is exclusive to the Cloud Identity SKU and does not incur any billing. ",
        }),
      ),
    }).annotate({
      description:
        'The `plan` property is required. In this version of the API, the G Suite plans are the flexible plan, annual commitment plan, and the 30-day free trial plan. For more information about the API"s payment plans, see the API concepts.',
    }),
  ),
  purchaseOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
    }),
  ),
  renewalSettings: Schema.optionalKey(
    RenewalSettingsSchema.annotate({
      description:
        'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center.',
    }),
  ),
  resourceUiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL to customer's Subscriptions page in the Admin console. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task using the Subscriptions page in the Admin console.",
    }),
  ),
  seats: Schema.optionalKey(
    SeatsSchema.annotate({
      description:
        'This is a required property. The number and limit of user seat licenses in the plan.',
    }),
  ),
  skuId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A required property. The `skuId` is a unique system identifier for a product's SKU assigned to a customer in the subscription. For products and SKUs available in this version of the API, see Product and SKU IDs.",
    }),
  ),
  skuName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Read-only external display name for a product's SKU assigned to a customer in the subscription. SKU names are subject to change at Google's discretion. For products and SKUs available in this version of the API, see Product and SKU IDs.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is an optional property.' }),
  ),
  subscriptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `subscriptionId` is the subscription identifier and is unique for each customer. This is a required property. Since a `subscriptionId` changes when a subscription is updated, we recommend not using this ID as a key for persistent data. Use the `subscriptionId` as described in retrieve all reseller subscriptions.',
    }),
  ),
  suspensionReasons: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Read-only field containing an enumerable of all the current suspension reasons for a subscription. It is possible for a subscription to have many concurrent, overlapping suspension reasons. A subscription's `STATUS` is `SUSPENDED` until all pending suspensions are removed. Possible options include: - `PENDING_TOS_ACCEPTANCE` - The customer has not logged in and accepted the G Suite Resold Terms of Services. - `RENEWAL_WITH_TYPE_CANCEL` - The customer's commitment ended and their service was cancelled at the end of their term. - `RESELLER_INITIATED` - A manual suspension invoked by a Reseller. - `TRIAL_ENDED` - The customer's trial expired without a plan selected. - `OTHER` - The customer is suspended for an internal Google reason (e.g. abuse or otherwise). ",
    }),
  ),
  transferInfo: Schema.optionalKey(
    Schema.Struct({
      currentLegacySkuId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The `skuId` of the current resold subscription. This is populated only when the customer has a subscription with a legacy SKU and the subscription resource is populated with the `skuId` of the SKU recommended for the transfer.',
        }),
      ),
      minimumTransferableSeats: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'When inserting a subscription, this is the minimum number of seats listed in the transfer order for this product. For example, if the customer has 20 users, the reseller cannot place a transfer order of 15 seats. The minimum is 20 seats.',
        }),
      ),
      transferabilityExpirationTime: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The time when transfer token or intent to transfer will expire. The time is in milliseconds using UNIX Epoch format.',
        }),
      ),
    }).annotate({
      description:
        'Read-only transfer related information for the subscription. For more information, see retrieve transferable subscriptions for a customer.',
    }),
  ),
  trialSettings: Schema.optionalKey(
    Schema.Struct({
      isInTrial: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Determines if a subscription's plan is in a 30-day free trial or not: - `true` — The plan is in trial. - `false` — The plan is not in trial. ",
        }),
      ),
      trialEndTime: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example Epoch converter.',
        }),
      ),
    }).annotate({
      description:
        'The G Suite annual commitment and flexible payment plans can be in a 30-day free trial. For more information, see the API concepts.',
    }),
  ),
}).annotate({ description: 'JSON template for a subscription.' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionsSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('reseller#subscriptions')),
  ).annotate({
    description:
      'Identifies the resource as a collection of subscriptions. Value: reseller#subscriptions',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(SubscriptionSchema).annotate({
      description: 'The subscriptions in this page of results.',
    }),
  ),
}).annotate({
  description:
    "A subscription manages the relationship of a Google customer's payment plan with a product's SKU, user licenses, 30-day free trial status, and renewal options. A primary role of a reseller is to manage the Google customer's subscriptions.",
})

export type Subscriptions = Schema.Schema.Type<typeof SubscriptionsSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      customerAuthToken: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const getAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const putAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const patchAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const postAppsResellerV1CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      customerAuthToken: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, subscriptionId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  },
)

export const deleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, subscriptionId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        deletionType: Schema.Literals(['deletion_type_undefined', 'cancel', 'transfer_to_direct']),
      }),
    ),
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, subscriptionId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, subscriptionId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ChangePlanRequestSchema),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, subscriptionId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(RenewalSettingsSchema),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, subscriptionId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(SeatsSchema),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, subscriptionId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, subscriptionId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const getAppsResellerV1ResellernotifyGetwatchdetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResellernotifyGetwatchdetailsResponseSchema),
})

export const postAppsResellerV1ResellernotifyRegisterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      serviceAccountEmailAddress: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResellernotifyResourceSchema),
})

export const postAppsResellerV1ResellernotifyUnregisterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      serviceAccountEmailAddress: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResellernotifyResourceSchema),
})

export const getAppsResellerV1SubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      customerAuthToken: Schema.optionalKey(Schema.String),
      customerId: Schema.optionalKey(Schema.String),
      customerNamePrefix: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionsSchema),
})
