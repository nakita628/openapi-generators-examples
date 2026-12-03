import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressSchema = z
  .object({
    addressLine1: z
      .string()
      .meta({
        description:
          "A customer's physical address. An address can be composed of one to three lines. The `addressline2` and `addressLine3` are optional.",
      })
      .exactOptional(),
    addressLine2: z.string().meta({ description: 'Line 2 of the address.' }).exactOptional(),
    addressLine3: z.string().meta({ description: 'Line 3 of the address.' }).exactOptional(),
    contactName: z
      .string()
      .meta({ description: "The customer contact's name. This is required." })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'For `countryCode` information, see the ISO 3166 country code elements. Verify that country is approved for resale of Google products. This property is required when creating a new customer.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('customers#address')
      .meta({
        description: 'Identifies the resource as a customer address. Value: `customers#address`',
      })
      .exactOptional(),
    locality: z
      .string()
      .meta({ description: 'An example of a `locality` value is the city of `San Francisco`.' })
      .exactOptional(),
    organizationName: z
      .string()
      .meta({ description: 'The company or company division name. This is required.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'A `postalCode` example is a postal zip code such as `94043`. This property is required when creating a new customer.',
      })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'An example of a `region` value is `CA` for the state of California.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for address of a customer.' })

export type Address = z.infer<typeof AddressSchema>

export const SeatsSchema = z
  .object({
    kind: z
      .string()
      .default('subscriptions#seats')
      .meta({
        description:
          'Identifies the resource as a subscription seat setting. Value: `subscriptions#seats`',
      })
      .exactOptional(),
    licensedNumberOfSeats: z
      .int32()
      .meta({
        description:
          "Read-only field containing the current number of users that are assigned a license for the product defined in `skuId`. This field's value is equivalent to the numerical count of users returned by the Enterprise License Manager API method: [`listForProductAndSku`](/admin-sdk/licensing/v1/reference/licenseAssignments/listForProductAndSku).",
      })
      .exactOptional(),
    maximumNumberOfSeats: z
      .int32()
      .meta({
        description:
          "This is a required property and is exclusive to subscriptions with `FLEXIBLE` or `TRIAL` plans. This property sets the maximum number of licensed users allowed on a subscription. This quantity can be increased up to the maximum limit defined in the reseller's contract. The minimum quantity is the current number of users in the customer account. *Note: *G Suite subscriptions automatically assign a license to every user.",
      })
      .exactOptional(),
    numberOfSeats: z
      .int32()
      .meta({
        description:
          'This is a required property and is exclusive to subscriptions with `ANNUAL_MONTHLY_PAY` and `ANNUAL_YEARLY_PAY` plans. This property sets the maximum number of licenses assignable to users on a subscription. The reseller can add more licenses, but once set, the `numberOfSeats` cannot be reduced until renewal. The reseller is invoiced based on the `numberOfSeats` value regardless of how many of these user licenses are assigned. *Note: *Google Workspace subscriptions automatically assign a license to every user.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for subscription seats.' })

export type Seats = z.infer<typeof SeatsSchema>

export const ChangePlanRequestSchema = z
  .object({
    dealCode: z
      .string()
      .meta({
        description:
          'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `changePlan` request in order to receive discounted rate. This property is optional. If a deal code has already been added to a subscription, this property may be left empty and the existing discounted rate will still apply (if not empty, only provide the deal code that is already present on the subscription). If a deal code has never been added to a subscription and this property is left blank, regular pricing will apply.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('subscriptions#changePlanRequest')
      .meta({
        description:
          'Identifies the resource as a subscription change plan request. Value: `subscriptions#changePlanRequest`',
      })
      .exactOptional(),
    planName: z
      .string()
      .meta({
        description:
          "The `planName` property is required. This is the name of the subscription's payment plan. For more information about the Google payment plans, see API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` - The annual commitment plan with monthly payments *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` - The annual commitment plan with yearly payments - `FLEXIBLE` - The flexible plan - `TRIAL` - The 30-day free trial plan ",
      })
      .exactOptional(),
    purchaseOrderId: z
      .string()
      .meta({
        description:
          'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
      })
      .exactOptional(),
    seats: SeatsSchema.meta({
      description:
        'This is a required property. The seats property is the number of user seat licenses.',
    }).exactOptional(),
  })
  .meta({ description: 'JSON template for the ChangePlan rpc request.' })

export type ChangePlanRequest = z.infer<typeof ChangePlanRequestSchema>

export const PrimaryAdminSchema = z
  .object({
    primaryEmail: z
      .string()
      .meta({
        description:
          "The business email of the primary administrator of the customer. The email verification link is sent to this email address at the time of customer creation. Primary administrators have access to the customer's Admin Console, including the ability to invite and evict users and manage the administrative needs of the customer.",
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for primary admin in case of TEAM customers' })

export type PrimaryAdmin = z.infer<typeof PrimaryAdminSchema>

export const CustomerSchema = z
  .object({
    alternateEmail: z
      .string()
      .meta({
        description:
          'Like the "Customer email" in the reseller tools, this email is the secondary contact used if something happens to the customer\'s service such as service outage or a security issue. This property is required when creating a new "domain" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a "team" customer.',
      })
      .exactOptional(),
    customerDomain: z
      .string()
      .meta({
        description:
          "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
      })
      .exactOptional(),
    customerDomainVerified: z
      .boolean()
      .meta({ description: "Whether the customer's primary domain has been verified." })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
      })
      .exactOptional(),
    customerType: z
      .enum(['customerTypeUnspecified', 'domain', 'team'])
      .meta({
        description:
          'Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('reseller#customer')
      .meta({ description: 'Identifies the resource as a customer. Value: `reseller#customer`' })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description:
          'Customer contact phone number. Must start with "+" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, "123". This field is silently ignored if invalid.',
      })
      .exactOptional(),
    postalAddress: AddressSchema.meta({
      description: "A customer's address information. Each field has a limit of 255 charcters.",
    }).exactOptional(),
    primaryAdmin: PrimaryAdminSchema.meta({
      description: 'The first admin details of the customer, present in case of TEAM customer.',
    }).exactOptional(),
    resourceUiUrl: z
      .string()
      .meta({
        description:
          "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "When a Google customer's account is registered with a reseller, the customer's subscriptions for Google services are managed by this reseller. A customer is described by a primary domain name and a physical address.",
  })

export type Customer = z.infer<typeof CustomerSchema>

export const RenewalSettingsSchema = z
  .object({
    kind: z
      .string()
      .default('subscriptions#renewalSettings')
      .meta({
        description:
          'Identifies the resource as a subscription renewal setting. Value: `subscriptions#renewalSettings`',
      })
      .exactOptional(),
    renewalType: z
      .string()
      .meta({
        description:
          'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center. When renewing a subscription, the `renewalType` is a required property.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for a subscription renewal settings.' })

export type RenewalSettings = z.infer<typeof RenewalSettingsSchema>

export const ResellernotifyGetwatchdetailsResponseSchema = z
  .object({
    serviceAccountEmailAddresses: z
      .array(z.string())
      .meta({ description: 'List of registered service accounts.' })
      .exactOptional(),
    topicName: z.string().meta({ description: 'Topic name of the PubSub' }).exactOptional(),
  })
  .meta({ description: 'JSON template for resellernotify getwatchdetails response.' })

export type ResellernotifyGetwatchdetailsResponse = z.infer<
  typeof ResellernotifyGetwatchdetailsResponseSchema
>

export const ResellernotifyResourceSchema = z
  .object({
    topicName: z.string().meta({ description: 'Topic name of the PubSub' }).exactOptional(),
  })
  .meta({ description: 'JSON template for resellernotify response.' })

export type ResellernotifyResource = z.infer<typeof ResellernotifyResourceSchema>

export const SubscriptionSchema = z
  .object({
    billingMethod: z
      .string()
      .meta({
        description: 'Read-only field that returns the current billing method for a subscription.',
      })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'The `creationTime` property is the date when subscription was created. It is in milliseconds using the Epoch format. See an example Epoch converter.',
      })
      .exactOptional(),
    customerDomain: z
      .string()
      .meta({ description: 'Primary domain name of the customer' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
      })
      .exactOptional(),
    dealCode: z
      .string()
      .meta({
        description:
          'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `insert` requests in order to receive discounted rate. This property is optional, regular pricing applies if left empty.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('reseller#subscription')
      .meta({
        description: 'Identifies the resource as a Subscription. Value: `reseller#subscription`',
      })
      .exactOptional(),
    plan: z
      .object({
        commitmentInterval: z
          .object({
            endTime: z
              .string()
              .meta({
                description:
                  "An annual commitment plan's interval's `endTime` in milliseconds using the UNIX Epoch format. See an example Epoch converter.",
              })
              .exactOptional(),
            startTime: z
              .string()
              .meta({
                description:
                  "An annual commitment plan's interval's `startTime` in milliseconds using UNIX Epoch format. See an example Epoch converter.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              "In this version of the API, annual commitment plan's interval is one year. *Note: *When `billingMethod` value is `OFFLINE`, the subscription property object `plan.commitmentInterval` is omitted in all API responses. ",
          })
          .exactOptional(),
        isCommitmentPlan: z
          .boolean()
          .meta({
            description:
              "The `isCommitmentPlan` property's boolean value identifies the plan as an annual commitment plan: - `true` — The subscription's plan is an annual commitment plan. - `false` — The plan is not an annual commitment plan. ",
          })
          .exactOptional(),
        planName: z
          .string()
          .meta({
            description:
              "The `planName` property is required. This is the name of the subscription's plan. For more information about the Google payment plans, see the API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` — The annual commitment plan with monthly payments. *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` — The annual commitment plan with yearly payments - `FLEXIBLE` — The flexible plan - `TRIAL` — The 30-day free trial plan. A subscription in trial will be suspended after the 30th free day if no payment plan is assigned. Calling `changePlan` will assign a payment plan to a trial but will not activate the plan. A trial will automatically begin its assigned payment plan after its 30th free day or immediately after calling `startPaidService`. - `FREE` — The free plan is exclusive to the Cloud Identity SKU and does not incur any billing. ",
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The `plan` property is required. In this version of the API, the G Suite plans are the flexible plan, annual commitment plan, and the 30-day free trial plan. For more information about the API"s payment plans, see the API concepts.',
      })
      .exactOptional(),
    purchaseOrderId: z
      .string()
      .meta({
        description:
          'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
      })
      .exactOptional(),
    renewalSettings: RenewalSettingsSchema.meta({
      description:
        'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center.',
    }).exactOptional(),
    resourceUiUrl: z
      .string()
      .meta({
        description:
          "URL to customer's Subscriptions page in the Admin console. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task using the Subscriptions page in the Admin console.",
      })
      .exactOptional(),
    seats: SeatsSchema.meta({
      description:
        'This is a required property. The number and limit of user seat licenses in the plan.',
    }).exactOptional(),
    skuId: z
      .string()
      .meta({
        description:
          "A required property. The `skuId` is a unique system identifier for a product's SKU assigned to a customer in the subscription. For products and SKUs available in this version of the API, see Product and SKU IDs.",
      })
      .exactOptional(),
    skuName: z
      .string()
      .meta({
        description:
          "Read-only external display name for a product's SKU assigned to a customer in the subscription. SKU names are subject to change at Google's discretion. For products and SKUs available in this version of the API, see Product and SKU IDs.",
      })
      .exactOptional(),
    status: z.string().meta({ description: 'This is an optional property.' }).exactOptional(),
    subscriptionId: z
      .string()
      .meta({
        description:
          'The `subscriptionId` is the subscription identifier and is unique for each customer. This is a required property. Since a `subscriptionId` changes when a subscription is updated, we recommend not using this ID as a key for persistent data. Use the `subscriptionId` as described in retrieve all reseller subscriptions.',
      })
      .exactOptional(),
    suspensionReasons: z
      .array(z.string())
      .meta({
        description:
          "Read-only field containing an enumerable of all the current suspension reasons for a subscription. It is possible for a subscription to have many concurrent, overlapping suspension reasons. A subscription's `STATUS` is `SUSPENDED` until all pending suspensions are removed. Possible options include: - `PENDING_TOS_ACCEPTANCE` - The customer has not logged in and accepted the G Suite Resold Terms of Services. - `RENEWAL_WITH_TYPE_CANCEL` - The customer's commitment ended and their service was cancelled at the end of their term. - `RESELLER_INITIATED` - A manual suspension invoked by a Reseller. - `TRIAL_ENDED` - The customer's trial expired without a plan selected. - `OTHER` - The customer is suspended for an internal Google reason (e.g. abuse or otherwise). ",
      })
      .exactOptional(),
    transferInfo: z
      .object({
        currentLegacySkuId: z
          .string()
          .meta({
            description:
              'The `skuId` of the current resold subscription. This is populated only when the customer has a subscription with a legacy SKU and the subscription resource is populated with the `skuId` of the SKU recommended for the transfer.',
          })
          .exactOptional(),
        minimumTransferableSeats: z
          .int32()
          .meta({
            description:
              'When inserting a subscription, this is the minimum number of seats listed in the transfer order for this product. For example, if the customer has 20 users, the reseller cannot place a transfer order of 15 seats. The minimum is 20 seats.',
          })
          .exactOptional(),
        transferabilityExpirationTime: z
          .string()
          .meta({
            description:
              'The time when transfer token or intent to transfer will expire. The time is in milliseconds using UNIX Epoch format.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Read-only transfer related information for the subscription. For more information, see retrieve transferable subscriptions for a customer.',
      })
      .exactOptional(),
    trialSettings: z
      .object({
        isInTrial: z
          .boolean()
          .meta({
            description:
              "Determines if a subscription's plan is in a 30-day free trial or not: - `true` — The plan is in trial. - `false` — The plan is not in trial. ",
          })
          .exactOptional(),
        trialEndTime: z
          .string()
          .meta({
            description:
              'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example Epoch converter.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The G Suite annual commitment and flexible payment plans can be in a 30-day free trial. For more information, see the API concepts.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for a subscription.' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionsSchema = z
  .object({
    kind: z
      .string()
      .default('reseller#subscriptions')
      .meta({
        description:
          'Identifies the resource as a collection of subscriptions. Value: reseller#subscriptions',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      })
      .exactOptional(),
    subscriptions: z
      .array(SubscriptionSchema)
      .meta({ description: 'The subscriptions in this page of results.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A subscription manages the relationship of a Google customer's payment plan with a product's SKU, user licenses, 30-day free trial status, and renewal options. A primary role of a reseller is to manage the Google customer's subscriptions.",
  })

export type Subscriptions = z.infer<typeof SubscriptionsSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerAuthToken: z.string().exactOptional(),
  }),
  json: CustomerSchema,
  response: CustomerSchema,
})

export const getAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CustomerSchema,
})

export const putAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CustomerSchema,
  response: CustomerSchema,
})

export const patchAppsResellerV1CustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CustomerSchema,
  response: CustomerSchema,
})

export const postAppsResellerV1CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerAuthToken: z.string().exactOptional(),
  }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler(
  {
    param: z.object({ customerId: z.string(), subscriptionId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: SubscriptionSchema,
  },
)

export const deleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), subscriptionId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      deletionType: z.enum(['deletion_type_undefined', 'cancel', 'transfer_to_direct']),
    }),
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), subscriptionId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), subscriptionId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: ChangePlanRequestSchema,
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), subscriptionId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: RenewalSettingsSchema,
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), subscriptionId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: SeatsSchema,
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), subscriptionId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: SubscriptionSchema,
  })

export const postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), subscriptionId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: SubscriptionSchema,
  })

export const getAppsResellerV1ResellernotifyGetwatchdetailsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ResellernotifyGetwatchdetailsResponseSchema,
})

export const postAppsResellerV1ResellernotifyRegisterHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    serviceAccountEmailAddress: z.string().exactOptional(),
  }),
  response: ResellernotifyResourceSchema,
})

export const postAppsResellerV1ResellernotifyUnregisterHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    serviceAccountEmailAddress: z.string().exactOptional(),
  }),
  response: ResellernotifyResourceSchema,
})

export const getAppsResellerV1SubscriptionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerAuthToken: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
    customerNamePrefix: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: SubscriptionsSchema,
})
