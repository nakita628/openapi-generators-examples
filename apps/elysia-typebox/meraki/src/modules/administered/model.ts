import { t, type UnwrapSchema } from 'elysia'

export const AdministeredModel = {
  getAdministeredIdentitiesMeResponse200: t.Object({
    name: t.Optional(t.String({ description: 'Username' })),
    email: t.Optional(t.String({ description: 'User email' })),
    lastUsedDashboardAt: t.Optional(t.Date({ description: 'Last seen active on Dashboard UI' })),
    authentication: t.Optional(
      t.Object(
        {
          mode: t.Optional(t.String({ description: 'Authentication mode' })),
          api: t.Optional(
            t.Object(
              {
                key: t.Optional(
                  t.Object(
                    {
                      created: t.Optional(
                        t.Boolean({ description: 'If API key is created for this user' }),
                      ),
                    },
                    { description: 'API key' },
                  ),
                ),
              },
              { description: 'API authentication' },
            ),
          ),
          twoFactor: t.Optional(
            t.Object(
              {
                enabled: t.Optional(
                  t.Boolean({
                    description: 'If twoFactor authentication is enabled for this user',
                  }),
                ),
              },
              { description: 'TwoFactor authentication' },
            ),
          ),
          saml: t.Optional(
            t.Object(
              {
                enabled: t.Optional(
                  t.Boolean({ description: 'If SAML authentication is enabled for this user' }),
                ),
              },
              { description: 'SAML authentication' },
            ),
          ),
        },
        { description: 'Authentication info' },
      ),
    ),
  }),
  getAdministeredIdentitiesMeApiKeysResponse200: t.Array(
    t.Object({
      suffix: t.Optional(t.String({ description: 'Last 4 characters of the API key' })),
      createdAt: t.Optional(t.String({ description: 'Date that the API key was created' })),
    }),
  ),
  generateAdministeredIdentitiesMeApiKeysResponse202: t.Object({
    key: t.Optional(
      t.String({
        description:
          'API key in plaintext. This value will not be accessible outside of key generation',
      }),
    ),
  }),
  revokeAdministeredIdentitiesMeApiKeysParams: t.Object({ suffix: t.String() }),
  getAdministeredLicensingSubscriptionEntitlementsQuery: t.Object({
    skus: t.Optional(t.Array(t.String())),
    subscriptionType: t.Optional(t.UnionEnum(['termed', 'unified'], { default: undefined })),
  }),
  getAdministeredLicensingSubscriptionEntitlementsResponse200: t.Object({
    sku: t.Optional(t.String({ description: 'The SKU identifier of the entitlement' })),
    name: t.Optional(t.String({ description: 'The user-facing name of the entitlement' })),
    productType: t.Optional(t.String({ description: 'The product type of the entitlement' })),
    productClass: t.Optional(
      t.String({ description: 'The product class associated with the entitlement' }),
    ),
    featureTier: t.Optional(
      t.String({
        description: 'The feature tier associated with the entitlement (null for add-ons)',
      }),
    ),
    isAddOn: t.Optional(t.Boolean({ description: 'Whether or not the entitlement is an add-on' })),
    isFree: t.Optional(
      t.Boolean({ description: 'Whether or not the entitlement is granted for free' }),
    ),
  }),
  getAdministeredLicensingSubscriptionSubscriptionsQuery: t.Object({
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
    subscriptionIds: t.Optional(t.Array(t.String())),
    organizationIds: t.Array(t.String()),
    statuses: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'], {
          default: undefined,
        }),
      ),
    ),
    productTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'appliance',
            'camera',
            'campusGateway',
            'cellularGateway',
            'secureConnect',
            'sensor',
            'switch',
            'systemsManager',
            'wireless',
            'wirelessController',
          ],
          { default: undefined },
        ),
      ),
    ),
    skus: t.Optional(t.Array(t.String())),
    name: t.Optional(t.String()),
    startDate: t.Optional(
      t.Union([
        t.Object({
          lt: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values less than the given value',
            }),
          ),
          gt: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values greater than the given value',
            }),
          ),
          lte: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values less than or equal to the given value',
            }),
          ),
          gte: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values greater than or equal to the given value',
            }),
          ),
          neq: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values not equal to the given value',
            }),
          ),
        }),
        t.Date(),
      ]),
    ),
    endDate: t.Optional(
      t.Union([
        t.Object({
          lt: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values less than the given value',
            }),
          ),
          gt: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values greater than the given value',
            }),
          ),
          lte: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values less than or equal to the given value',
            }),
          ),
          gte: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values greater than or equal to the given value',
            }),
          ),
          neq: t.Optional(
            t.Date({
              description:
                'comparative operator used to filter for all values not equal to the given value',
            }),
          ),
        }),
        t.Date(),
      ]),
    ),
  }),
  getAdministeredLicensingSubscriptionSubscriptionsResponse200: t.Array(
    t.Object({
      subscriptionId: t.Optional(t.String({ description: "Subscription's ID" })),
      name: t.Optional(t.String({ description: 'Subscription name' })),
      description: t.Optional(t.String({ description: 'Subscription description' })),
      status: t.Optional(
        t.UnionEnum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'], {
          description: 'Subscription status',
          default: undefined,
        }),
      ),
      startDate: t.Optional(t.Date({ description: 'Subscription start date' })),
      endDate: t.Optional(t.Date({ description: 'Subscription expiration date' })),
      lastUpdatedAt: t.Optional(t.Date({ description: 'When the subscription was last changed' })),
      webOrderId: t.Optional(t.String({ description: 'Web order id' })),
      type: t.Optional(
        t.UnionEnum(['enterpriseAgreement', 'termed'], {
          description: 'Subscription type',
          default: undefined,
        }),
      ),
      smartAccount: t.Optional(
        t.Object(
          {
            status: t.Optional(t.String({ description: 'Subscription Smart Account status' })),
            account: t.Optional(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'Smart Account ID' })),
                  name: t.Optional(t.String({ description: 'The name of the smart account' })),
                  domain: t.Optional(t.String({ description: 'The domain of the Smart Account' })),
                },
                { description: 'Smart Account data' },
              ),
            ),
          },
          { description: 'Smart Account linkage information' },
        ),
      ),
      renewalRequested: t.Optional(
        t.Boolean({ description: 'Whether a renewal has been requested for the subscription' }),
      ),
      productTypes: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'accessManager',
              'appliance',
              'camera',
              'cellularGateway',
              'sensor',
              'switch',
              'systemsManager',
              'wireless',
            ],
            { default: undefined },
          ),
          { description: 'Products the subscription has entitlements for' },
        ),
      ),
      entitlements: t.Optional(
        t.Array(
          t.Object({
            sku: t.Optional(t.String({ description: 'SKU of the required product' })),
            seats: t.Optional(
              t.Object(
                {
                  assigned: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Number of seats in use' }),
                  ),
                  available: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Number of seats available for use',
                    }),
                  ),
                  limit: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Total number of seats provided by this subscription for this sku',
                    }),
                  ),
                },
                { description: 'Seat distribution' },
              ),
            ),
          }),
          { description: 'Entitlement info' },
        ),
      ),
      counts: t.Optional(
        t.Object(
          {
            seats: t.Optional(
              t.Object(
                {
                  assigned: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Number of seats in use' }),
                  ),
                  available: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Number of seats available for use',
                    }),
                  ),
                  limit: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Total number of seats provided by this subscription',
                    }),
                  ),
                },
                { description: 'Seat distribution' },
              ),
            ),
            networks: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of networks bound to this subscription',
              }),
            ),
            organizations: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of organizations bound to this subscription',
              }),
            ),
          },
          { description: 'Numeric breakdown of network, organizations, entitlement counts' },
        ),
      ),
      enterpriseAgreement: t.Optional(
        t.Object(
          {
            suites: t.Optional(
              t.Array(t.String(), {
                description: 'List of suites included. Empty for non-EA subscriptions.',
              }),
            ),
          },
          { description: 'enterprise agreement details' },
        ),
      ),
    }),
  ),
  claimAdministeredLicensingSubscriptionSubscriptionsQuery: t.Object({
    validate: t.Optional(t.Boolean()),
  }),
  claimAdministeredLicensingSubscriptionSubscriptionsBody: t.Object(
    {
      claimKey: t.String({ description: "The subscription's claim key" }),
      organizationId: t.String({
        description: 'The id of the organization claiming the subscription',
      }),
      name: t.Optional(t.String({ description: 'Friendly name to identify the subscription' })),
      description: t.Optional(
        t.String({ description: 'Extra details or notes about the subscription' }),
      ),
    },
    {
      example: {
        validate: true,
        claimKey: 'S2345-6789A-BCDEF-GHJKM',
        organizationId: '12345678910',
        name: 'Corporate subscription',
        description: 'Subscription for all main offices',
      },
    },
  ),
  claimAdministeredLicensingSubscriptionSubscriptionsResponse200: t.Object({
    subscriptionId: t.Optional(t.String({ description: "Subscription's ID" })),
    name: t.Optional(t.String({ description: 'Subscription name' })),
    description: t.Optional(t.String({ description: 'Subscription description' })),
    status: t.Optional(
      t.UnionEnum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'], {
        description: 'Subscription status',
        default: undefined,
      }),
    ),
    startDate: t.Optional(t.Date({ description: 'Subscription start date' })),
    endDate: t.Optional(t.Date({ description: 'Subscription expiration date' })),
    lastUpdatedAt: t.Optional(t.Date({ description: 'When the subscription was last changed' })),
    webOrderId: t.Optional(t.String({ description: 'Web order id' })),
    type: t.Optional(
      t.UnionEnum(['enterpriseAgreement', 'termed'], {
        description: 'Subscription type',
        default: undefined,
      }),
    ),
    smartAccount: t.Optional(
      t.Object(
        {
          status: t.Optional(t.String({ description: 'Subscription Smart Account status' })),
          account: t.Optional(
            t.Object(
              {
                id: t.Optional(t.String({ description: 'Smart Account ID' })),
                name: t.Optional(t.String({ description: 'The name of the smart account' })),
                domain: t.Optional(t.String({ description: 'The domain of the Smart Account' })),
              },
              { description: 'Smart Account data' },
            ),
          ),
        },
        { description: 'Smart Account linkage information' },
      ),
    ),
    renewalRequested: t.Optional(
      t.Boolean({ description: 'Whether a renewal has been requested for the subscription' }),
    ),
    productTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'accessManager',
            'appliance',
            'camera',
            'cellularGateway',
            'sensor',
            'switch',
            'systemsManager',
            'wireless',
          ],
          { default: undefined },
        ),
        { description: 'Products the subscription has entitlements for' },
      ),
    ),
    entitlements: t.Optional(
      t.Array(
        t.Object({
          sku: t.Optional(t.String({ description: 'SKU of the required product' })),
          seats: t.Optional(
            t.Object(
              {
                assigned: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of seats in use' }),
                ),
                available: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of seats available for use',
                  }),
                ),
                limit: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total number of seats provided by this subscription for this sku',
                  }),
                ),
              },
              { description: 'Seat distribution' },
            ),
          ),
        }),
        { description: 'Entitlement info' },
      ),
    ),
    counts: t.Optional(
      t.Object(
        {
          seats: t.Optional(
            t.Object(
              {
                assigned: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of seats in use' }),
                ),
                available: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of seats available for use',
                  }),
                ),
                limit: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total number of seats provided by this subscription',
                  }),
                ),
              },
              { description: 'Seat distribution' },
            ),
          ),
          networks: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of networks bound to this subscription',
            }),
          ),
          organizations: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of organizations bound to this subscription',
            }),
          ),
        },
        { description: 'Numeric breakdown of network, organizations, entitlement counts' },
      ),
    ),
    enterpriseAgreement: t.Optional(
      t.Object(
        {
          suites: t.Optional(
            t.Array(t.String(), {
              description: 'List of suites included. Empty for non-EA subscriptions.',
            }),
          ),
        },
        { description: 'enterprise agreement details' },
      ),
    ),
  }),
  validateAdministeredLicensingSubscriptionSubscriptionsClaimKeyBody: t.Object(
    { claimKey: t.String({ description: "The subscription's claim key" }) },
    { example: { claimKey: 'S2345-6789A-BCDEF-GHJKM' } },
  ),
  validateAdministeredLicensingSubscriptionSubscriptionsClaimKeyResponse200: t.Object({
    subscriptionId: t.Optional(t.String({ description: "Subscription's ID" })),
    name: t.Optional(t.String({ description: 'Subscription name' })),
    description: t.Optional(t.String({ description: 'Subscription description' })),
    status: t.Optional(
      t.UnionEnum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'], {
        description: 'Subscription status',
        default: undefined,
      }),
    ),
    startDate: t.Optional(t.Date({ description: 'Subscription start date' })),
    endDate: t.Optional(t.Date({ description: 'Subscription expiration date' })),
    lastUpdatedAt: t.Optional(t.Date({ description: 'When the subscription was last changed' })),
    webOrderId: t.Optional(t.String({ description: 'Web order id' })),
    type: t.Optional(
      t.UnionEnum(['enterpriseAgreement', 'termed'], {
        description: 'Subscription type',
        default: undefined,
      }),
    ),
    smartAccount: t.Optional(
      t.Object(
        {
          status: t.Optional(t.String({ description: 'Subscription Smart Account status' })),
          account: t.Optional(
            t.Object(
              {
                id: t.Optional(t.String({ description: 'Smart Account ID' })),
                name: t.Optional(t.String({ description: 'The name of the smart account' })),
                domain: t.Optional(t.String({ description: 'The domain of the Smart Account' })),
              },
              { description: 'Smart Account data' },
            ),
          ),
        },
        { description: 'Smart Account linkage information' },
      ),
    ),
    renewalRequested: t.Optional(
      t.Boolean({ description: 'Whether a renewal has been requested for the subscription' }),
    ),
    productTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'accessManager',
            'appliance',
            'camera',
            'cellularGateway',
            'sensor',
            'switch',
            'systemsManager',
            'wireless',
          ],
          { default: undefined },
        ),
        { description: 'Products the subscription has entitlements for' },
      ),
    ),
    entitlements: t.Optional(
      t.Array(
        t.Object({
          sku: t.Optional(t.String({ description: 'SKU of the required product' })),
          seats: t.Optional(
            t.Object(
              {
                assigned: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of seats in use' }),
                ),
                available: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of seats available for use',
                  }),
                ),
                limit: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total number of seats provided by this subscription for this sku',
                  }),
                ),
              },
              { description: 'Seat distribution' },
            ),
          ),
        }),
        { description: 'Entitlement info' },
      ),
    ),
    counts: t.Optional(
      t.Object(
        {
          seats: t.Optional(
            t.Object(
              {
                assigned: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of seats in use' }),
                ),
                available: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of seats available for use',
                  }),
                ),
                limit: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total number of seats provided by this subscription',
                  }),
                ),
              },
              { description: 'Seat distribution' },
            ),
          ),
          networks: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of networks bound to this subscription',
            }),
          ),
          organizations: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of organizations bound to this subscription',
            }),
          ),
        },
        { description: 'Numeric breakdown of network, organizations, entitlement counts' },
      ),
    ),
    enterpriseAgreement: t.Optional(
      t.Object(
        {
          suites: t.Optional(
            t.Array(t.String(), {
              description: 'List of suites included. Empty for non-EA subscriptions.',
            }),
          ),
        },
        { description: 'enterprise agreement details' },
      ),
    ),
  }),
  getAdministeredLicensingSubscriptionSubscriptionsComplianceStatusesQuery: t.Object({
    organizationIds: t.Array(t.String()),
    subscriptionIds: t.Optional(t.Array(t.String())),
  }),
  getAdministeredLicensingSubscriptionSubscriptionsComplianceStatusesResponse200: t.Array(
    t.Object({
      subscription: t.Optional(
        t.Object(
          {
            id: t.Optional(t.String({ description: "Subscription's ID" })),
            name: t.Optional(
              t.String({ description: 'Friendly name to identify the subscription' }),
            ),
            status: t.Optional(
              t.String({
                description:
                  'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
              }),
            ),
          },
          { description: 'Subscription details' },
        ),
      ),
      violations: t.Optional(
        t.Object(
          {
            byProductClass: t.Optional(
              t.Array(
                t.Object({
                  productClass: t.Optional(t.String({ description: 'Name of the product class' })),
                  gracePeriodEndsAt: t.Optional(
                    t.String({ description: 'End date of the grace period in ISO 8601 format' }),
                  ),
                  missing: t.Optional(
                    t.Object(
                      {
                        entitlements: t.Optional(
                          t.Array(
                            t.Object({
                              sku: t.Optional(
                                t.String({ description: 'SKU of the required product' }),
                              ),
                              quantity: t.Optional(
                                t.Integer({
                                  maximum: 9007199254740991,
                                  description: 'Number required',
                                }),
                              ),
                            }),
                            { description: 'List of missing entitlements' },
                          ),
                        ),
                      },
                      { description: 'Missing entitlements details' },
                    ),
                  ),
                }),
                { description: 'List of violations by product class that are not compliance' },
              ),
            ),
          },
          { description: 'Violations' },
        ),
      ),
    }),
  ),
  bindAdministeredLicensingSubscriptionSubscriptionParams: t.Object({ subscriptionId: t.String() }),
  bindAdministeredLicensingSubscriptionSubscriptionQuery: t.Object({
    validate: t.Optional(t.Boolean()),
  }),
  bindAdministeredLicensingSubscriptionSubscriptionBody: t.Object(
    {
      networkIds: t.Optional(
        t.Array(t.String(), { description: 'List of network ids to bind to the subscription' }),
      ),
    },
    { example: { networkIds: ['L_1234', 'N_5678'], validate: true } },
  ),
  bindAdministeredLicensingSubscriptionSubscriptionResponse200: t.Object({
    subscriptionId: t.Optional(t.String({ description: 'Subscription ID' })),
    networks: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Network ID' })),
          name: t.Optional(t.String({ description: 'Network name' })),
        }),
        { description: 'Unbound networks' },
      ),
    ),
    errors: t.Optional(t.Array(t.String(), { description: 'Array of errors if failed' })),
    insufficientEntitlements: t.Optional(
      t.Array(
        t.Object({
          sku: t.Optional(t.String({ description: 'SKU of the required product' })),
          quantity: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number required' }),
          ),
        }),
        {
          description:
            'A list of entitlements required to successfully bind the networks to the subscription',
        },
      ),
    ),
  }),
} as const

export type AdministeredModel = {
  [k in keyof typeof AdministeredModel]: UnwrapSchema<(typeof AdministeredModel)[k]>
}
