import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const administeredHandler = new Hono()
  .get(
    '/administered/identities/me',
    describeRoute({
      description: 'Returns the identity of the current user.',
      operationId: 'getAdministeredIdentitiesMe',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  name: z.string().meta({ description: 'Username' }).exactOptional(),
                  email: z.string().meta({ description: 'User email' }).exactOptional(),
                  lastUsedDashboardAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Last seen active on Dashboard UI' })
                    .exactOptional(),
                  authentication: z
                    .object({
                      mode: z.string().meta({ description: 'Authentication mode' }).exactOptional(),
                      api: z
                        .object({
                          key: z
                            .object({
                              created: z
                                .boolean()
                                .meta({ description: 'If API key is created for this user' })
                                .exactOptional(),
                            })
                            .meta({ description: 'API key' })
                            .exactOptional(),
                        })
                        .meta({ description: 'API authentication' })
                        .exactOptional(),
                      twoFactor: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description: 'If twoFactor authentication is enabled for this user',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'TwoFactor authentication' })
                        .exactOptional(),
                      saml: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description: 'If SAML authentication is enabled for this user',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'SAML authentication' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Authentication info' })
                    .exactOptional(),
                }),
              ),
              example: {
                name: 'Miles Meraki',
                email: 'miles@meraki.com',
                lastUsedDashboardAt: '2018-02-11T00:00:00.090210Z',
                authentication: {
                  mode: 'email',
                  api: { key: { created: true } },
                  twoFactor: { enabled: false },
                  saml: { enabled: false },
                },
              },
            },
          },
        },
      },
      summary: 'Returns the identity of the current user.',
      tags: ['administered', 'monitor', 'identities', 'me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/identities/me/api/keys',
    describeRoute({
      description:
        'List the non-sensitive metadata associated with the API keys that belong to the user',
      operationId: 'getAdministeredIdentitiesMeApiKeys',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    suffix: z
                      .string()
                      .meta({ description: 'Last 4 characters of the API key' })
                      .exactOptional(),
                    createdAt: z
                      .string()
                      .meta({ description: 'Date that the API key was created' })
                      .exactOptional(),
                  }),
                ),
              ),
              example: [{ suffix: 'da4f', createdAt: '2018-02-11T00:00:00.090210Z' }],
            },
          },
        },
      },
      summary:
        'List the non-sensitive metadata associated with the API keys that belong to the user',
      tags: ['administered', 'configure', 'identities', 'me', 'api', 'keys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/identities/me/api/keys/generate',
    describeRoute({
      description:
        'Generates an API key for an identity. For users who have access to more than one organization, the change will take up to five minutes to propagate. If one of the organizations is currently under maintenance, the change may not propagate fully until after the maintenance has been completed.',
      operationId: 'generateAdministeredIdentitiesMeApiKeys',
      responses: {
        '202': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  key: z
                    .string()
                    .meta({
                      description:
                        'API key in plaintext. This value will not be accessible outside of key generation',
                    })
                    .exactOptional(),
                }),
              ),
              example: { key: '1284392014819' },
            },
          },
        },
      },
      summary: 'Generates an API key for an identity',
      tags: ['administered', 'configure', 'identities', 'me', 'api', 'keys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/identities/me/api/keys/:suffix/revoke',
    describeRoute({
      description:
        "Revokes an identity's API key, using the last four characters of the key. For users who have access to more than one organization, the change will take up to five minutes to propagate. If one of the organizations is currently under maintenance, the change may not propagate fully until after the maintenance has been completed.",
      operationId: 'revokeAdministeredIdentitiesMeApiKeys',
      responses: { '202': { description: 'Successful operation' } },
      summary: "Revokes an identity's API key, using the last four characters of the key",
      tags: ['administered', 'configure', 'identities', 'me', 'api', 'keys'],
    }),
    validator('param', z.object({ suffix: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/entitlements',
    describeRoute({
      description: 'Retrieve the list of purchasable entitlements',
      operationId: 'getAdministeredLicensingSubscriptionEntitlements',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  sku: z
                    .string()
                    .meta({ description: 'The SKU identifier of the entitlement' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'The user-facing name of the entitlement' })
                    .exactOptional(),
                  productType: z
                    .string()
                    .meta({ description: 'The product type of the entitlement' })
                    .exactOptional(),
                  productClass: z
                    .string()
                    .meta({ description: 'The product class associated with the entitlement' })
                    .exactOptional(),
                  featureTier: z
                    .string()
                    .meta({
                      description:
                        'The feature tier associated with the entitlement (null for add-ons)',
                    })
                    .exactOptional(),
                  isAddOn: z
                    .boolean()
                    .meta({ description: 'Whether or not the entitlement is an add-on' })
                    .exactOptional(),
                  isFree: z
                    .boolean()
                    .meta({ description: 'Whether or not the entitlement is granted for free' })
                    .exactOptional(),
                }),
              ),
              example: {
                sku: 'LIC-MR-A',
                name: 'MR',
                productType: 'wireless',
                productClass: 'MR',
                featureTier: 'advantage',
                isAddOn: false,
                isFree: false,
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
      summary: 'Retrieve the list of purchasable entitlements',
      tags: ['licensing', 'configure', 'subscription', 'entitlements'],
    }),
    validator(
      'query',
      z.object({
        skus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subscriptionType: z.enum(['termed', 'unified']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/subscriptions',
    describeRoute({
      description: 'List available subscriptions',
      operationId: 'getAdministeredLicensingSubscriptionSubscriptions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    subscriptionId: z
                      .string()
                      .meta({ description: "Subscription's ID" })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Subscription name' }).exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Subscription description' })
                      .exactOptional(),
                    status: z
                      .enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])
                      .meta({ description: 'Subscription status' })
                      .exactOptional(),
                    startDate: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Subscription start date' })
                      .exactOptional(),
                    endDate: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Subscription expiration date' })
                      .exactOptional(),
                    lastUpdatedAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the subscription was last changed' })
                      .exactOptional(),
                    webOrderId: z.string().meta({ description: 'Web order id' }).exactOptional(),
                    type: z
                      .enum(['enterpriseAgreement', 'termed'])
                      .meta({ description: 'Subscription type' })
                      .exactOptional(),
                    smartAccount: z
                      .object({
                        status: z
                          .string()
                          .meta({ description: 'Subscription Smart Account status' })
                          .exactOptional(),
                        account: z
                          .object({
                            id: z
                              .string()
                              .meta({ description: 'Smart Account ID' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'The name of the smart account' })
                              .exactOptional(),
                            domain: z
                              .string()
                              .meta({ description: 'The domain of the Smart Account' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Smart Account data' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Smart Account linkage information' })
                      .exactOptional(),
                    renewalRequested: z
                      .boolean()
                      .meta({
                        description: 'Whether a renewal has been requested for the subscription',
                      })
                      .exactOptional(),
                    productTypes: z
                      .array(
                        z.enum([
                          'accessManager',
                          'appliance',
                          'camera',
                          'cellularGateway',
                          'sensor',
                          'switch',
                          'systemsManager',
                          'wireless',
                        ]),
                      )
                      .meta({ description: 'Products the subscription has entitlements for' })
                      .exactOptional(),
                    entitlements: z
                      .array(
                        z.object({
                          sku: z
                            .string()
                            .meta({ description: 'SKU of the required product' })
                            .exactOptional(),
                          seats: z
                            .object({
                              assigned: z
                                .int()
                                .meta({ description: 'Number of seats in use' })
                                .exactOptional(),
                              available: z
                                .int()
                                .meta({ description: 'Number of seats available for use' })
                                .exactOptional(),
                              limit: z
                                .int()
                                .meta({
                                  description:
                                    'Total number of seats provided by this subscription for this sku',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Seat distribution' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Entitlement info' })
                      .exactOptional(),
                    counts: z
                      .object({
                        seats: z
                          .object({
                            assigned: z
                              .int()
                              .meta({ description: 'Number of seats in use' })
                              .exactOptional(),
                            available: z
                              .int()
                              .meta({ description: 'Number of seats available for use' })
                              .exactOptional(),
                            limit: z
                              .int()
                              .meta({
                                description: 'Total number of seats provided by this subscription',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Seat distribution' })
                          .exactOptional(),
                        networks: z
                          .int()
                          .meta({ description: 'Number of networks bound to this subscription' })
                          .exactOptional(),
                        organizations: z
                          .int()
                          .meta({
                            description: 'Number of organizations bound to this subscription',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Numeric breakdown of network, organizations, entitlement counts',
                      })
                      .exactOptional(),
                    enterpriseAgreement: z
                      .object({
                        suites: z
                          .array(z.string())
                          .meta({
                            description: 'List of suites included. Empty for non-EA subscriptions.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'enterprise agreement details' })
                      .exactOptional(),
                  }),
                ),
              ),
              example: [
                {
                  subscriptionId: '2345',
                  name: 'Corporate subscription',
                  description: 'A description',
                  status: 'active',
                  startDate: '2027-06-30T00:00:00Z',
                  endDate: '2028-06-30T00:00:00Z',
                  lastUpdatedAt: '2027-09-21T00:00:00Z',
                  webOrderId: '55598764',
                  type: 'termed',
                  smartAccount: {
                    status: 'active',
                    account: {
                      id: '99995678',
                      name: 'Corporate Smart Account',
                      domain: 'smart_account_domain',
                    },
                  },
                  renewalRequested: false,
                  productTypes: ['wireless'],
                  entitlements: [
                    { sku: 'LIC-MS-400-L-A', seats: { assigned: 10, available: 15, limit: 25 } },
                  ],
                  counts: {
                    seats: { assigned: 10, available: 15, limit: 25 },
                    networks: 1,
                    organizations: 1,
                  },
                  enterpriseAgreement: { suites: ['networking'] },
                },
              ],
            },
          },
          headers: {
            Link: {
              schema: { type: 'string' },
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
      summary: 'List available subscriptions',
      tags: ['licensing', 'configure', 'subscription', 'subscriptions'],
    }),
    validator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        subscriptionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        organizationIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        skus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        startDate: z
          .union([
            z.object({
              lt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than the given value',
                })
                .exactOptional(),
              gt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than the given value',
                })
                .exactOptional(),
              lte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than or equal to the given value',
                })
                .exactOptional(),
              gte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than or equal to the given value',
                })
                .exactOptional(),
              neq: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values not equal to the given value',
                })
                .exactOptional(),
            }),
            z.iso.datetime({ offset: true }),
          ])
          .exactOptional(),
        endDate: z
          .union([
            z.object({
              lt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than the given value',
                })
                .exactOptional(),
              gt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than the given value',
                })
                .exactOptional(),
              lte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than or equal to the given value',
                })
                .exactOptional(),
              gte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than or equal to the given value',
                })
                .exactOptional(),
              neq: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values not equal to the given value',
                })
                .exactOptional(),
            }),
            z.iso.datetime({ offset: true }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/claim',
    describeRoute({
      description: 'Claim a subscription into an organization.',
      operationId: 'claimAdministeredLicensingSubscriptionSubscriptions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  subscriptionId: z
                    .string()
                    .meta({ description: "Subscription's ID" })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Subscription name' }).exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Subscription description' })
                    .exactOptional(),
                  status: z
                    .enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])
                    .meta({ description: 'Subscription status' })
                    .exactOptional(),
                  startDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Subscription start date' })
                    .exactOptional(),
                  endDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Subscription expiration date' })
                    .exactOptional(),
                  lastUpdatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the subscription was last changed' })
                    .exactOptional(),
                  webOrderId: z.string().meta({ description: 'Web order id' }).exactOptional(),
                  type: z
                    .enum(['enterpriseAgreement', 'termed'])
                    .meta({ description: 'Subscription type' })
                    .exactOptional(),
                  smartAccount: z
                    .object({
                      status: z
                        .string()
                        .meta({ description: 'Subscription Smart Account status' })
                        .exactOptional(),
                      account: z
                        .object({
                          id: z.string().meta({ description: 'Smart Account ID' }).exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'The name of the smart account' })
                            .exactOptional(),
                          domain: z
                            .string()
                            .meta({ description: 'The domain of the Smart Account' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Smart Account data' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Smart Account linkage information' })
                    .exactOptional(),
                  renewalRequested: z
                    .boolean()
                    .meta({
                      description: 'Whether a renewal has been requested for the subscription',
                    })
                    .exactOptional(),
                  productTypes: z
                    .array(
                      z.enum([
                        'accessManager',
                        'appliance',
                        'camera',
                        'cellularGateway',
                        'sensor',
                        'switch',
                        'systemsManager',
                        'wireless',
                      ]),
                    )
                    .meta({ description: 'Products the subscription has entitlements for' })
                    .exactOptional(),
                  entitlements: z
                    .array(
                      z.object({
                        sku: z
                          .string()
                          .meta({ description: 'SKU of the required product' })
                          .exactOptional(),
                        seats: z
                          .object({
                            assigned: z
                              .int()
                              .meta({ description: 'Number of seats in use' })
                              .exactOptional(),
                            available: z
                              .int()
                              .meta({ description: 'Number of seats available for use' })
                              .exactOptional(),
                            limit: z
                              .int()
                              .meta({
                                description:
                                  'Total number of seats provided by this subscription for this sku',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Seat distribution' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Entitlement info' })
                    .exactOptional(),
                  counts: z
                    .object({
                      seats: z
                        .object({
                          assigned: z
                            .int()
                            .meta({ description: 'Number of seats in use' })
                            .exactOptional(),
                          available: z
                            .int()
                            .meta({ description: 'Number of seats available for use' })
                            .exactOptional(),
                          limit: z
                            .int()
                            .meta({
                              description: 'Total number of seats provided by this subscription',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Seat distribution' })
                        .exactOptional(),
                      networks: z
                        .int()
                        .meta({ description: 'Number of networks bound to this subscription' })
                        .exactOptional(),
                      organizations: z
                        .int()
                        .meta({ description: 'Number of organizations bound to this subscription' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Numeric breakdown of network, organizations, entitlement counts',
                    })
                    .exactOptional(),
                  enterpriseAgreement: z
                    .object({
                      suites: z
                        .array(z.string())
                        .meta({
                          description: 'List of suites included. Empty for non-EA subscriptions.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'enterprise agreement details' })
                    .exactOptional(),
                }),
              ),
              example: {
                subscriptionId: '2345',
                name: 'Corporate subscription',
                description: 'A description',
                status: 'active',
                startDate: '2027-06-30T00:00:00Z',
                endDate: '2028-06-30T00:00:00Z',
                lastUpdatedAt: '2027-09-21T00:00:00Z',
                webOrderId: '55598764',
                type: 'termed',
                smartAccount: {
                  status: 'active',
                  account: {
                    id: '99995678',
                    name: 'Corporate Smart Account',
                    domain: 'smart_account_domain',
                  },
                },
                renewalRequested: false,
                productTypes: ['wireless'],
                entitlements: [
                  { sku: 'LIC-MS-400-L-A', seats: { assigned: 10, available: 15, limit: 25 } },
                ],
                counts: {
                  seats: { assigned: 10, available: 15, limit: 25 },
                  networks: 1,
                  organizations: 1,
                },
                enterpriseAgreement: { suites: ['networking'] },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
      summary: 'Claim a subscription into an organization.',
      tags: ['licensing', 'configure', 'subscription', 'subscriptions'],
    }),
    validator('query', z.object({ validate: z.stringbool().exactOptional() })),
    validator(
      'json',
      z
        .object({
          claimKey: z.string().meta({ description: "The subscription's claim key" }),
          organizationId: z
            .string()
            .meta({ description: 'The id of the organization claiming the subscription' }),
          name: z
            .string()
            .meta({ description: 'Friendly name to identify the subscription' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Extra details or notes about the subscription' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              validate: true,
              claimKey: 'S2345-6789A-BCDEF-GHJKM',
              organizationId: '12345678910',
              name: 'Corporate subscription',
              description: 'Subscription for all main offices',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/claimKey/validate',
    describeRoute({
      description:
        'Find a subscription by claim key. Returns 400 if the key has already been claimed.',
      operationId: 'validateAdministeredLicensingSubscriptionSubscriptionsClaimKey',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  subscriptionId: z
                    .string()
                    .meta({ description: "Subscription's ID" })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Subscription name' }).exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Subscription description' })
                    .exactOptional(),
                  status: z
                    .enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])
                    .meta({ description: 'Subscription status' })
                    .exactOptional(),
                  startDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Subscription start date' })
                    .exactOptional(),
                  endDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Subscription expiration date' })
                    .exactOptional(),
                  lastUpdatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the subscription was last changed' })
                    .exactOptional(),
                  webOrderId: z.string().meta({ description: 'Web order id' }).exactOptional(),
                  type: z
                    .enum(['enterpriseAgreement', 'termed'])
                    .meta({ description: 'Subscription type' })
                    .exactOptional(),
                  smartAccount: z
                    .object({
                      status: z
                        .string()
                        .meta({ description: 'Subscription Smart Account status' })
                        .exactOptional(),
                      account: z
                        .object({
                          id: z.string().meta({ description: 'Smart Account ID' }).exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'The name of the smart account' })
                            .exactOptional(),
                          domain: z
                            .string()
                            .meta({ description: 'The domain of the Smart Account' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Smart Account data' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Smart Account linkage information' })
                    .exactOptional(),
                  renewalRequested: z
                    .boolean()
                    .meta({
                      description: 'Whether a renewal has been requested for the subscription',
                    })
                    .exactOptional(),
                  productTypes: z
                    .array(
                      z.enum([
                        'accessManager',
                        'appliance',
                        'camera',
                        'cellularGateway',
                        'sensor',
                        'switch',
                        'systemsManager',
                        'wireless',
                      ]),
                    )
                    .meta({ description: 'Products the subscription has entitlements for' })
                    .exactOptional(),
                  entitlements: z
                    .array(
                      z.object({
                        sku: z
                          .string()
                          .meta({ description: 'SKU of the required product' })
                          .exactOptional(),
                        seats: z
                          .object({
                            assigned: z
                              .int()
                              .meta({ description: 'Number of seats in use' })
                              .exactOptional(),
                            available: z
                              .int()
                              .meta({ description: 'Number of seats available for use' })
                              .exactOptional(),
                            limit: z
                              .int()
                              .meta({
                                description:
                                  'Total number of seats provided by this subscription for this sku',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Seat distribution' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Entitlement info' })
                    .exactOptional(),
                  counts: z
                    .object({
                      seats: z
                        .object({
                          assigned: z
                            .int()
                            .meta({ description: 'Number of seats in use' })
                            .exactOptional(),
                          available: z
                            .int()
                            .meta({ description: 'Number of seats available for use' })
                            .exactOptional(),
                          limit: z
                            .int()
                            .meta({
                              description: 'Total number of seats provided by this subscription',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Seat distribution' })
                        .exactOptional(),
                      networks: z
                        .int()
                        .meta({ description: 'Number of networks bound to this subscription' })
                        .exactOptional(),
                      organizations: z
                        .int()
                        .meta({ description: 'Number of organizations bound to this subscription' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Numeric breakdown of network, organizations, entitlement counts',
                    })
                    .exactOptional(),
                  enterpriseAgreement: z
                    .object({
                      suites: z
                        .array(z.string())
                        .meta({
                          description: 'List of suites included. Empty for non-EA subscriptions.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'enterprise agreement details' })
                    .exactOptional(),
                }),
              ),
              example: {
                subscriptionId: '2345',
                name: 'Corporate subscription',
                description: 'A description',
                status: 'active',
                startDate: '2027-06-30T00:00:00Z',
                endDate: '2028-06-30T00:00:00Z',
                lastUpdatedAt: '2027-09-21T00:00:00Z',
                webOrderId: '55598764',
                type: 'termed',
                smartAccount: {
                  status: 'active',
                  account: {
                    id: '99995678',
                    name: 'Corporate Smart Account',
                    domain: 'smart_account_domain',
                  },
                },
                renewalRequested: false,
                productTypes: ['wireless'],
                entitlements: [
                  { sku: 'LIC-MS-400-L-A', seats: { assigned: 10, available: 15, limit: 25 } },
                ],
                counts: {
                  seats: { assigned: 10, available: 15, limit: 25 },
                  networks: 1,
                  organizations: 1,
                },
                enterpriseAgreement: { suites: ['networking'] },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
      summary: 'Find a subscription by claim key',
      tags: ['licensing', 'configure', 'subscription', 'subscriptions', 'claimKey'],
    }),
    validator(
      'json',
      z
        .object({ claimKey: z.string().meta({ description: "The subscription's claim key" }) })
        .meta({ examples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/subscriptions/compliance/statuses',
    describeRoute({
      description: 'Get compliance status for requested subscriptions',
      operationId: 'getAdministeredLicensingSubscriptionSubscriptionsComplianceStatuses',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    subscription: z
                      .object({
                        id: z.string().meta({ description: "Subscription's ID" }).exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Friendly name to identify the subscription' })
                          .exactOptional(),
                        status: z
                          .string()
                          .meta({
                            description:
                              'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Subscription details' })
                      .exactOptional(),
                    violations: z
                      .object({
                        byProductClass: z
                          .array(
                            z.object({
                              productClass: z
                                .string()
                                .meta({ description: 'Name of the product class' })
                                .exactOptional(),
                              gracePeriodEndsAt: z
                                .string()
                                .meta({
                                  description: 'End date of the grace period in ISO 8601 format',
                                })
                                .exactOptional(),
                              missing: z
                                .object({
                                  entitlements: z
                                    .array(
                                      z.object({
                                        sku: z
                                          .string()
                                          .meta({ description: 'SKU of the required product' })
                                          .exactOptional(),
                                        quantity: z
                                          .int()
                                          .meta({ description: 'Number required' })
                                          .exactOptional(),
                                      }),
                                    )
                                    .meta({ description: 'List of missing entitlements' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Missing entitlements details' })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'List of violations by product class that are not compliance',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Violations' })
                      .exactOptional(),
                  }),
                ),
              ),
              example: [
                {
                  subscription: { id: '12345', name: 'Corporate Subscription', status: 'active' },
                  violations: {
                    byProductClass: [
                      {
                        productClass: 'MS 100 Small',
                        gracePeriodEndsAt: '2023-12-07T00:00:00Z',
                        missing: { entitlements: [{ sku: 'LIC-MS-100-S-E', quantity: 11 }] },
                      },
                    ],
                  },
                },
              ],
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
      summary: 'Get compliance status for requested subscriptions',
      tags: ['licensing', 'configure', 'subscription', 'subscriptions', 'compliance', 'statuses'],
    }),
    validator(
      'query',
      z.object({
        organizationIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        subscriptionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/:subscriptionId/bind',
    describeRoute({
      description: 'Bind networks to a subscription',
      operationId: 'bindAdministeredLicensingSubscriptionSubscription',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  subscriptionId: z
                    .string()
                    .meta({ description: 'Subscription ID' })
                    .exactOptional(),
                  networks: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Network ID' }).exactOptional(),
                        name: z.string().meta({ description: 'Network name' }).exactOptional(),
                      }),
                    )
                    .meta({ description: 'Unbound networks' })
                    .exactOptional(),
                  errors: z
                    .array(z.string())
                    .meta({ description: 'Array of errors if failed' })
                    .exactOptional(),
                  insufficientEntitlements: z
                    .array(
                      z.object({
                        sku: z
                          .string()
                          .meta({ description: 'SKU of the required product' })
                          .exactOptional(),
                        quantity: z.int().meta({ description: 'Number required' }).exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'A list of entitlements required to successfully bind the networks to the subscription',
                    })
                    .exactOptional(),
                }),
              ),
              example: {
                subscriptionId: 'XY1234567',
                networks: [{ id: 'L_1234', name: 'Corporate network' }],
                errors: ['Insufficient licenses'],
                insufficientEntitlements: [{ sku: 'LIC-MS-400-L-A', quantity: 5 }],
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
      summary: 'Bind networks to a subscription',
      tags: ['licensing', 'configure', 'subscription', 'subscriptions'],
    }),
    validator('param', z.object({ subscriptionId: z.string() })),
    validator('query', z.object({ validate: z.stringbool().exactOptional() })),
    validator(
      'json',
      z
        .object({
          networkIds: z
            .array(z.string())
            .meta({ description: 'List of network ids to bind to the subscription' })
            .exactOptional(),
        })
        .meta({ examples: [{ networkIds: ['L_1234', 'N_5678'], validate: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
