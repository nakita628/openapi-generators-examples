import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    addressLine1: t.Optional(
      t.String({
        description:
          "A customer's physical address. An address can be composed of one to three lines. The `addressline2` and `addressLine3` are optional.",
      }),
    ),
    addressLine2: t.Optional(t.String({ description: 'Line 2 of the address.' })),
    addressLine3: t.Optional(t.String({ description: 'Line 3 of the address.' })),
    contactName: t.Optional(
      t.String({ description: "The customer contact's name. This is required." }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          'For `countryCode` information, see the ISO 3166 country code elements. Verify that country is approved for resale of Google products. This property is required when creating a new customer.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Identifies the resource as a customer address. Value: `customers#address`',
        default: 'customers#address',
      }),
    ),
    locality: t.Optional(
      t.String({ description: 'An example of a `locality` value is the city of `San Francisco`.' }),
    ),
    organizationName: t.Optional(
      t.String({ description: 'The company or company division name. This is required.' }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'A `postalCode` example is a postal zip code such as `94043`. This property is required when creating a new customer.',
      }),
    ),
    region: t.Optional(
      t.String({
        description: 'An example of a `region` value is `CA` for the state of California.',
      }),
    ),
  },
  { description: 'JSON template for address of a customer.' },
)

export const SeatsSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies the resource as a subscription seat setting. Value: `subscriptions#seats`',
        default: 'subscriptions#seats',
      }),
    ),
    licensedNumberOfSeats: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Read-only field containing the current number of users that are assigned a license for the product defined in `skuId`. This field's value is equivalent to the numerical count of users returned by the Enterprise License Manager API method: [`listForProductAndSku`](/admin-sdk/licensing/v1/reference/licenseAssignments/listForProductAndSku).",
      }),
    ),
    maximumNumberOfSeats: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "This is a required property and is exclusive to subscriptions with `FLEXIBLE` or `TRIAL` plans. This property sets the maximum number of licensed users allowed on a subscription. This quantity can be increased up to the maximum limit defined in the reseller's contract. The minimum quantity is the current number of users in the customer account. *Note: *G Suite subscriptions automatically assign a license to every user.",
      }),
    ),
    numberOfSeats: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This is a required property and is exclusive to subscriptions with `ANNUAL_MONTHLY_PAY` and `ANNUAL_YEARLY_PAY` plans. This property sets the maximum number of licenses assignable to users on a subscription. The reseller can add more licenses, but once set, the `numberOfSeats` cannot be reduced until renewal. The reseller is invoiced based on the `numberOfSeats` value regardless of how many of these user licenses are assigned. *Note: *Google Workspace subscriptions automatically assign a license to every user.',
      }),
    ),
  },
  { description: 'JSON template for subscription seats.' },
)

export const ChangePlanRequestSchema = t.Object(
  {
    dealCode: t.Optional(
      t.String({
        description:
          'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `changePlan` request in order to receive discounted rate. This property is optional. If a deal code has already been added to a subscription, this property may be left empty and the existing discounted rate will still apply (if not empty, only provide the deal code that is already present on the subscription). If a deal code has never been added to a subscription and this property is left blank, regular pricing will apply.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies the resource as a subscription change plan request. Value: `subscriptions#changePlanRequest`',
        default: 'subscriptions#changePlanRequest',
      }),
    ),
    planName: t.Optional(
      t.String({
        description:
          "The `planName` property is required. This is the name of the subscription's payment plan. For more information about the Google payment plans, see API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` - The annual commitment plan with monthly payments *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` - The annual commitment plan with yearly payments - `FLEXIBLE` - The flexible plan - `TRIAL` - The 30-day free trial plan ",
      }),
    ),
    purchaseOrderId: t.Optional(
      t.String({
        description:
          'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
      }),
    ),
    seats: t.Optional(SeatsSchema),
  },
  { description: 'JSON template for the ChangePlan rpc request.' },
)

export const PrimaryAdminSchema = t.Object(
  {
    primaryEmail: t.Optional(
      t.String({
        description:
          "The business email of the primary administrator of the customer. The email verification link is sent to this email address at the time of customer creation. Primary administrators have access to the customer's Admin Console, including the ability to invite and evict users and manage the administrative needs of the customer.",
      }),
    ),
  },
  { description: 'JSON template for primary admin in case of TEAM customers' },
)

export const CustomerSchema = t.Object(
  {
    alternateEmail: t.Optional(
      t.String({
        description:
          'Like the "Customer email" in the reseller tools, this email is the secondary contact used if something happens to the customer\'s service such as service outage or a security issue. This property is required when creating a new "domain" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a "team" customer.',
      }),
    ),
    customerDomain: t.Optional(
      t.String({
        description:
          "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
      }),
    ),
    customerDomainVerified: t.Optional(
      t.Boolean({ description: "Whether the customer's primary domain has been verified." }),
    ),
    customerId: t.Optional(
      t.String({
        description:
          'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
      }),
    ),
    customerType: t.Optional(
      t.UnionEnum(['customerTypeUnspecified', 'domain', 'team'], {
        description:
          'Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Identifies the resource as a customer. Value: `reseller#customer`',
        default: 'reseller#customer',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'Customer contact phone number. Must start with "+" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, "123". This field is silently ignored if invalid.',
      }),
    ),
    postalAddress: t.Optional(AddressSchema),
    primaryAdmin: t.Optional(PrimaryAdminSchema),
    resourceUiUrl: t.Optional(
      t.String({
        description:
          "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
      }),
    ),
  },
  {
    description:
      "When a Google customer's account is registered with a reseller, the customer's subscriptions for Google services are managed by this reseller. A customer is described by a primary domain name and a physical address.",
  },
)

export const RenewalSettingsSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies the resource as a subscription renewal setting. Value: `subscriptions#renewalSettings`',
        default: 'subscriptions#renewalSettings',
      }),
    ),
    renewalType: t.Optional(
      t.String({
        description:
          'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center. When renewing a subscription, the `renewalType` is a required property.',
      }),
    ),
  },
  { description: 'JSON template for a subscription renewal settings.' },
)

export const ResellernotifyGetwatchdetailsResponseSchema = t.Object(
  {
    serviceAccountEmailAddresses: t.Optional(
      t.Array(t.String(), { description: 'List of registered service accounts.' }),
    ),
    topicName: t.Optional(t.String({ description: 'Topic name of the PubSub' })),
  },
  { description: 'JSON template for resellernotify getwatchdetails response.' },
)

export const ResellernotifyResourceSchema = t.Object(
  { topicName: t.Optional(t.String({ description: 'Topic name of the PubSub' })) },
  { description: 'JSON template for resellernotify response.' },
)

export const SubscriptionSchema = t.Object(
  {
    billingMethod: t.Optional(
      t.String({
        description: 'Read-only field that returns the current billing method for a subscription.',
      }),
    ),
    creationTime: t.Optional(
      t.String({
        description:
          'The `creationTime` property is the date when subscription was created. It is in milliseconds using the Epoch format. See an example Epoch converter.',
      }),
    ),
    customerDomain: t.Optional(t.String({ description: 'Primary domain name of the customer' })),
    customerId: t.Optional(
      t.String({
        description:
          'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
      }),
    ),
    dealCode: t.Optional(
      t.String({
        description:
          'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `insert` requests in order to receive discounted rate. This property is optional, regular pricing applies if left empty.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Identifies the resource as a Subscription. Value: `reseller#subscription`',
        default: 'reseller#subscription',
      }),
    ),
    plan: t.Optional(
      t.Object(
        {
          commitmentInterval: t.Optional(
            t.Object(
              {
                endTime: t.Optional(
                  t.String({
                    description:
                      "An annual commitment plan's interval's `endTime` in milliseconds using the UNIX Epoch format. See an example Epoch converter.",
                  }),
                ),
                startTime: t.Optional(
                  t.String({
                    description:
                      "An annual commitment plan's interval's `startTime` in milliseconds using UNIX Epoch format. See an example Epoch converter.",
                  }),
                ),
              },
              {
                description:
                  "In this version of the API, annual commitment plan's interval is one year. *Note: *When `billingMethod` value is `OFFLINE`, the subscription property object `plan.commitmentInterval` is omitted in all API responses. ",
              },
            ),
          ),
          isCommitmentPlan: t.Optional(
            t.Boolean({
              description:
                "The `isCommitmentPlan` property's boolean value identifies the plan as an annual commitment plan: - `true` — The subscription's plan is an annual commitment plan. - `false` — The plan is not an annual commitment plan. ",
            }),
          ),
          planName: t.Optional(
            t.String({
              description:
                "The `planName` property is required. This is the name of the subscription's plan. For more information about the Google payment plans, see the API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` — The annual commitment plan with monthly payments. *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` — The annual commitment plan with yearly payments - `FLEXIBLE` — The flexible plan - `TRIAL` — The 30-day free trial plan. A subscription in trial will be suspended after the 30th free day if no payment plan is assigned. Calling `changePlan` will assign a payment plan to a trial but will not activate the plan. A trial will automatically begin its assigned payment plan after its 30th free day or immediately after calling `startPaidService`. - `FREE` — The free plan is exclusive to the Cloud Identity SKU and does not incur any billing. ",
            }),
          ),
        },
        {
          description:
            'The `plan` property is required. In this version of the API, the G Suite plans are the flexible plan, annual commitment plan, and the 30-day free trial plan. For more information about the API"s payment plans, see the API concepts.',
        },
      ),
    ),
    purchaseOrderId: t.Optional(
      t.String({
        description:
          'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
      }),
    ),
    renewalSettings: t.Optional(RenewalSettingsSchema),
    resourceUiUrl: t.Optional(
      t.String({
        description:
          "URL to customer's Subscriptions page in the Admin console. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task using the Subscriptions page in the Admin console.",
      }),
    ),
    seats: t.Optional(SeatsSchema),
    skuId: t.Optional(
      t.String({
        description:
          "A required property. The `skuId` is a unique system identifier for a product's SKU assigned to a customer in the subscription. For products and SKUs available in this version of the API, see Product and SKU IDs.",
      }),
    ),
    skuName: t.Optional(
      t.String({
        description:
          "Read-only external display name for a product's SKU assigned to a customer in the subscription. SKU names are subject to change at Google's discretion. For products and SKUs available in this version of the API, see Product and SKU IDs.",
      }),
    ),
    status: t.Optional(t.String({ description: 'This is an optional property.' })),
    subscriptionId: t.Optional(
      t.String({
        description:
          'The `subscriptionId` is the subscription identifier and is unique for each customer. This is a required property. Since a `subscriptionId` changes when a subscription is updated, we recommend not using this ID as a key for persistent data. Use the `subscriptionId` as described in retrieve all reseller subscriptions.',
      }),
    ),
    suspensionReasons: t.Optional(
      t.Array(t.String(), {
        description:
          "Read-only field containing an enumerable of all the current suspension reasons for a subscription. It is possible for a subscription to have many concurrent, overlapping suspension reasons. A subscription's `STATUS` is `SUSPENDED` until all pending suspensions are removed. Possible options include: - `PENDING_TOS_ACCEPTANCE` - The customer has not logged in and accepted the G Suite Resold Terms of Services. - `RENEWAL_WITH_TYPE_CANCEL` - The customer's commitment ended and their service was cancelled at the end of their term. - `RESELLER_INITIATED` - A manual suspension invoked by a Reseller. - `TRIAL_ENDED` - The customer's trial expired without a plan selected. - `OTHER` - The customer is suspended for an internal Google reason (e.g. abuse or otherwise). ",
      }),
    ),
    transferInfo: t.Optional(
      t.Object(
        {
          currentLegacySkuId: t.Optional(
            t.String({
              description:
                'The `skuId` of the current resold subscription. This is populated only when the customer has a subscription with a legacy SKU and the subscription resource is populated with the `skuId` of the SKU recommended for the transfer.',
            }),
          ),
          minimumTransferableSeats: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'When inserting a subscription, this is the minimum number of seats listed in the transfer order for this product. For example, if the customer has 20 users, the reseller cannot place a transfer order of 15 seats. The minimum is 20 seats.',
            }),
          ),
          transferabilityExpirationTime: t.Optional(
            t.String({
              description:
                'The time when transfer token or intent to transfer will expire. The time is in milliseconds using UNIX Epoch format.',
            }),
          ),
        },
        {
          description:
            'Read-only transfer related information for the subscription. For more information, see retrieve transferable subscriptions for a customer.',
        },
      ),
    ),
    trialSettings: t.Optional(
      t.Object(
        {
          isInTrial: t.Optional(
            t.Boolean({
              description:
                "Determines if a subscription's plan is in a 30-day free trial or not: - `true` — The plan is in trial. - `false` — The plan is not in trial. ",
            }),
          ),
          trialEndTime: t.Optional(
            t.String({
              description:
                'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example Epoch converter.',
            }),
          ),
        },
        {
          description:
            'The G Suite annual commitment and flexible payment plans can be in a 30-day free trial. For more information, see the API concepts.',
        },
      ),
    ),
  },
  { description: 'JSON template for a subscription.' },
)

export const SubscriptionsSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies the resource as a collection of subscriptions. Value: reseller#subscriptions',
        default: 'reseller#subscriptions',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    subscriptions: t.Optional(
      t.Array(SubscriptionSchema, { description: 'The subscriptions in this page of results.' }),
    ),
  },
  {
    description:
      "A subscription manages the relationship of a Google customer's payment plan with a product's SKU, user licenses, 30-day free trial status, and renewal options. A primary role of a reseller is to manage the Google customer's subscriptions.",
  },
)
