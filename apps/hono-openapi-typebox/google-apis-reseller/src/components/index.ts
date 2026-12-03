import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AddressSchema = Type.Object(
  {
    addressLine1: Type.Optional(
      Type.String({
        description:
          "A customer's physical address. An address can be composed of one to three lines. The `addressline2` and `addressLine3` are optional.",
      }),
    ),
    addressLine2: Type.Optional(Type.String({ description: 'Line 2 of the address.' })),
    addressLine3: Type.Optional(Type.String({ description: 'Line 3 of the address.' })),
    contactName: Type.Optional(
      Type.String({ description: "The customer contact's name. This is required." }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          'For `countryCode` information, see the ISO 3166 country code elements. Verify that country is approved for resale of Google products. This property is required when creating a new customer.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies the resource as a customer address. Value: `customers#address`',
        default: 'customers#address',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description: 'An example of a `locality` value is the city of `San Francisco`.',
      }),
    ),
    organizationName: Type.Optional(
      Type.String({ description: 'The company or company division name. This is required.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'A `postalCode` example is a postal zip code such as `94043`. This property is required when creating a new customer.',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'An example of a `region` value is `CA` for the state of California.',
      }),
    ),
  },
  { ref: 'Address', description: 'JSON template for address of a customer.' },
)

export type Address = Static<typeof AddressSchema>

export const SeatsSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies the resource as a subscription seat setting. Value: `subscriptions#seats`',
        default: 'subscriptions#seats',
      }),
    ),
    licensedNumberOfSeats: Type.Optional(
      Type.Integer({
        description:
          "Read-only field containing the current number of users that are assigned a license for the product defined in `skuId`. This field's value is equivalent to the numerical count of users returned by the Enterprise License Manager API method: [`listForProductAndSku`](/admin-sdk/licensing/v1/reference/licenseAssignments/listForProductAndSku).",
      }),
    ),
    maximumNumberOfSeats: Type.Optional(
      Type.Integer({
        description:
          "This is a required property and is exclusive to subscriptions with `FLEXIBLE` or `TRIAL` plans. This property sets the maximum number of licensed users allowed on a subscription. This quantity can be increased up to the maximum limit defined in the reseller's contract. The minimum quantity is the current number of users in the customer account. *Note: *G Suite subscriptions automatically assign a license to every user.",
      }),
    ),
    numberOfSeats: Type.Optional(
      Type.Integer({
        description:
          'This is a required property and is exclusive to subscriptions with `ANNUAL_MONTHLY_PAY` and `ANNUAL_YEARLY_PAY` plans. This property sets the maximum number of licenses assignable to users on a subscription. The reseller can add more licenses, but once set, the `numberOfSeats` cannot be reduced until renewal. The reseller is invoiced based on the `numberOfSeats` value regardless of how many of these user licenses are assigned. *Note: *Google Workspace subscriptions automatically assign a license to every user.',
      }),
    ),
  },
  { ref: 'Seats', description: 'JSON template for subscription seats.' },
)

export type Seats = Static<typeof SeatsSchema>

export const ChangePlanRequestSchema = Type.Object(
  {
    dealCode: Type.Optional(
      Type.String({
        description:
          'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `changePlan` request in order to receive discounted rate. This property is optional. If a deal code has already been added to a subscription, this property may be left empty and the existing discounted rate will still apply (if not empty, only provide the deal code that is already present on the subscription). If a deal code has never been added to a subscription and this property is left blank, regular pricing will apply.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies the resource as a subscription change plan request. Value: `subscriptions#changePlanRequest`',
        default: 'subscriptions#changePlanRequest',
      }),
    ),
    planName: Type.Optional(
      Type.String({
        description:
          "The `planName` property is required. This is the name of the subscription's payment plan. For more information about the Google payment plans, see API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` - The annual commitment plan with monthly payments *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` - The annual commitment plan with yearly payments - `FLEXIBLE` - The flexible plan - `TRIAL` - The 30-day free trial plan ",
      }),
    ),
    purchaseOrderId: Type.Optional(
      Type.String({
        description:
          'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
      }),
    ),
    seats: Type.Optional(SeatsSchema),
  },
  { ref: 'ChangePlanRequest', description: 'JSON template for the ChangePlan rpc request.' },
)

export type ChangePlanRequest = Static<typeof ChangePlanRequestSchema>

export const PrimaryAdminSchema = Type.Object(
  {
    primaryEmail: Type.Optional(
      Type.String({
        description:
          "The business email of the primary administrator of the customer. The email verification link is sent to this email address at the time of customer creation. Primary administrators have access to the customer's Admin Console, including the ability to invite and evict users and manage the administrative needs of the customer.",
      }),
    ),
  },
  { ref: 'PrimaryAdmin', description: 'JSON template for primary admin in case of TEAM customers' },
)

export type PrimaryAdmin = Static<typeof PrimaryAdminSchema>

export const CustomerSchema = Type.Object(
  {
    alternateEmail: Type.Optional(
      Type.String({
        description:
          'Like the "Customer email" in the reseller tools, this email is the secondary contact used if something happens to the customer\'s service such as service outage or a security issue. This property is required when creating a new "domain" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a "team" customer.',
      }),
    ),
    customerDomain: Type.Optional(
      Type.String({
        description:
          "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
      }),
    ),
    customerDomainVerified: Type.Optional(
      Type.Boolean({ description: "Whether the customer's primary domain has been verified." }),
    ),
    customerId: Type.Optional(
      Type.String({
        description:
          'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
      }),
    ),
    customerType: Type.Optional(
      Type.Union(
        [Type.Literal('customerTypeUnspecified'), Type.Literal('domain'), Type.Literal('team')],
        {
          description:
            'Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).',
        },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies the resource as a customer. Value: `reseller#customer`',
        default: 'reseller#customer',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'Customer contact phone number. Must start with "+" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, "123". This field is silently ignored if invalid.',
      }),
    ),
    postalAddress: Type.Optional(AddressSchema),
    primaryAdmin: Type.Optional(PrimaryAdminSchema),
    resourceUiUrl: Type.Optional(
      Type.String({
        description:
          "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
      }),
    ),
  },
  {
    ref: 'Customer',
    description:
      "When a Google customer's account is registered with a reseller, the customer's subscriptions for Google services are managed by this reseller. A customer is described by a primary domain name and a physical address.",
  },
)

export type Customer = Static<typeof CustomerSchema>

export const RenewalSettingsSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies the resource as a subscription renewal setting. Value: `subscriptions#renewalSettings`',
        default: 'subscriptions#renewalSettings',
      }),
    ),
    renewalType: Type.Optional(
      Type.String({
        description:
          'Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center. When renewing a subscription, the `renewalType` is a required property.',
      }),
    ),
  },
  { ref: 'RenewalSettings', description: 'JSON template for a subscription renewal settings.' },
)

export type RenewalSettings = Static<typeof RenewalSettingsSchema>

export const ResellernotifyGetwatchdetailsResponseSchema = Type.Object(
  {
    serviceAccountEmailAddresses: Type.Optional(
      Type.Array(Type.String(), { description: 'List of registered service accounts.' }),
    ),
    topicName: Type.Optional(Type.String({ description: 'Topic name of the PubSub' })),
  },
  {
    ref: 'ResellernotifyGetwatchdetailsResponse',
    description: 'JSON template for resellernotify getwatchdetails response.',
  },
)

export type ResellernotifyGetwatchdetailsResponse = Static<
  typeof ResellernotifyGetwatchdetailsResponseSchema
>

export const ResellernotifyResourceSchema = Type.Object(
  { topicName: Type.Optional(Type.String({ description: 'Topic name of the PubSub' })) },
  { ref: 'ResellernotifyResource', description: 'JSON template for resellernotify response.' },
)

export type ResellernotifyResource = Static<typeof ResellernotifyResourceSchema>

export const SubscriptionSchema = Type.Object(
  {
    billingMethod: Type.Optional(
      Type.String({
        description: 'Read-only field that returns the current billing method for a subscription.',
      }),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'The `creationTime` property is the date when subscription was created. It is in milliseconds using the Epoch format. See an example Epoch converter.',
      }),
    ),
    customerDomain: Type.Optional(
      Type.String({ description: 'Primary domain name of the customer' }),
    ),
    customerId: Type.Optional(
      Type.String({
        description:
          'This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.',
      }),
    ),
    dealCode: Type.Optional(
      Type.String({
        description:
          'Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `insert` requests in order to receive discounted rate. This property is optional, regular pricing applies if left empty.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies the resource as a Subscription. Value: `reseller#subscription`',
        default: 'reseller#subscription',
      }),
    ),
    plan: Type.Optional(
      Type.Object(
        {
          commitmentInterval: Type.Optional(
            Type.Object(
              {
                endTime: Type.Optional(
                  Type.String({
                    description:
                      "An annual commitment plan's interval's `endTime` in milliseconds using the UNIX Epoch format. See an example Epoch converter.",
                  }),
                ),
                startTime: Type.Optional(
                  Type.String({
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
          isCommitmentPlan: Type.Optional(
            Type.Boolean({
              description:
                "The `isCommitmentPlan` property's boolean value identifies the plan as an annual commitment plan: - `true` — The subscription's plan is an annual commitment plan. - `false` — The plan is not an annual commitment plan. ",
            }),
          ),
          planName: Type.Optional(
            Type.String({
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
    purchaseOrderId: Type.Optional(
      Type.String({
        description:
          'This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.',
      }),
    ),
    renewalSettings: Type.Optional(RenewalSettingsSchema),
    resourceUiUrl: Type.Optional(
      Type.String({
        description:
          "URL to customer's Subscriptions page in the Admin console. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task using the Subscriptions page in the Admin console.",
      }),
    ),
    seats: Type.Optional(SeatsSchema),
    skuId: Type.Optional(
      Type.String({
        description:
          "A required property. The `skuId` is a unique system identifier for a product's SKU assigned to a customer in the subscription. For products and SKUs available in this version of the API, see Product and SKU IDs.",
      }),
    ),
    skuName: Type.Optional(
      Type.String({
        description:
          "Read-only external display name for a product's SKU assigned to a customer in the subscription. SKU names are subject to change at Google's discretion. For products and SKUs available in this version of the API, see Product and SKU IDs.",
      }),
    ),
    status: Type.Optional(Type.String({ description: 'This is an optional property.' })),
    subscriptionId: Type.Optional(
      Type.String({
        description:
          'The `subscriptionId` is the subscription identifier and is unique for each customer. This is a required property. Since a `subscriptionId` changes when a subscription is updated, we recommend not using this ID as a key for persistent data. Use the `subscriptionId` as described in retrieve all reseller subscriptions.',
      }),
    ),
    suspensionReasons: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Read-only field containing an enumerable of all the current suspension reasons for a subscription. It is possible for a subscription to have many concurrent, overlapping suspension reasons. A subscription's `STATUS` is `SUSPENDED` until all pending suspensions are removed. Possible options include: - `PENDING_TOS_ACCEPTANCE` - The customer has not logged in and accepted the G Suite Resold Terms of Services. - `RENEWAL_WITH_TYPE_CANCEL` - The customer's commitment ended and their service was cancelled at the end of their term. - `RESELLER_INITIATED` - A manual suspension invoked by a Reseller. - `TRIAL_ENDED` - The customer's trial expired without a plan selected. - `OTHER` - The customer is suspended for an internal Google reason (e.g. abuse or otherwise). ",
      }),
    ),
    transferInfo: Type.Optional(
      Type.Object(
        {
          currentLegacySkuId: Type.Optional(
            Type.String({
              description:
                'The `skuId` of the current resold subscription. This is populated only when the customer has a subscription with a legacy SKU and the subscription resource is populated with the `skuId` of the SKU recommended for the transfer.',
            }),
          ),
          minimumTransferableSeats: Type.Optional(
            Type.Integer({
              description:
                'When inserting a subscription, this is the minimum number of seats listed in the transfer order for this product. For example, if the customer has 20 users, the reseller cannot place a transfer order of 15 seats. The minimum is 20 seats.',
            }),
          ),
          transferabilityExpirationTime: Type.Optional(
            Type.String({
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
    trialSettings: Type.Optional(
      Type.Object(
        {
          isInTrial: Type.Optional(
            Type.Boolean({
              description:
                "Determines if a subscription's plan is in a 30-day free trial or not: - `true` — The plan is in trial. - `false` — The plan is not in trial. ",
            }),
          ),
          trialEndTime: Type.Optional(
            Type.String({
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
  { ref: 'Subscription', description: 'JSON template for a subscription.' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionsSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies the resource as a collection of subscriptions. Value: reseller#subscriptions',
        default: 'reseller#subscriptions',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(SubscriptionSchema, { description: 'The subscriptions in this page of results.' }),
    ),
  },
  {
    ref: 'Subscriptions',
    description:
      "A subscription manages the relationship of a Google customer's payment plan with a product's SKU, user licenses, 30-day free trial status, and renewal options. A primary role of a reseller is to manage the Google customer's subscriptions.",
  },
)

export type Subscriptions = Static<typeof SubscriptionsSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
