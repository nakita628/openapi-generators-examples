import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Username')),
                    email: v.pipe(v.string(), v.description('User email')),
                    lastUsedDashboardAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Last seen active on Dashboard UI'),
                    ),
                    authentication: v.pipe(
                      v.partial(
                        v.object({
                          mode: v.pipe(v.string(), v.description('Authentication mode')),
                          api: v.pipe(
                            v.partial(
                              v.object({
                                key: v.pipe(
                                  v.partial(
                                    v.object({
                                      created: v.pipe(
                                        v.boolean(),
                                        v.description('If API key is created for this user'),
                                      ),
                                    }),
                                  ),
                                  v.description('API key'),
                                ),
                              }),
                            ),
                            v.description('API authentication'),
                          ),
                          twoFactor: v.pipe(
                            v.partial(
                              v.object({
                                enabled: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If twoFactor authentication is enabled for this user',
                                  ),
                                ),
                              }),
                            ),
                            v.description('TwoFactor authentication'),
                          ),
                          saml: v.pipe(
                            v.partial(
                              v.object({
                                enabled: v.pipe(
                                  v.boolean(),
                                  v.description('If SAML authentication is enabled for this user'),
                                ),
                              }),
                            ),
                            v.description('SAML authentication'),
                          ),
                        }),
                      ),
                      v.description('Authentication info'),
                    ),
                  }),
                ),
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
                v.array(
                  v.partial(
                    v.object({
                      suffix: v.pipe(v.string(), v.description('Last 4 characters of the API key')),
                      createdAt: v.pipe(
                        v.string(),
                        v.description('Date that the API key was created'),
                      ),
                    }),
                  ),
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
                v.partial(
                  v.object({
                    key: v.pipe(
                      v.string(),
                      v.description(
                        'API key in plaintext. This value will not be accessible outside of key generation',
                      ),
                    ),
                  }),
                ),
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
    validator('param', v.object({ suffix: v.string() })),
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
                v.partial(
                  v.object({
                    sku: v.pipe(v.string(), v.description('The SKU identifier of the entitlement')),
                    name: v.pipe(
                      v.string(),
                      v.description('The user-facing name of the entitlement'),
                    ),
                    productType: v.pipe(
                      v.string(),
                      v.description('The product type of the entitlement'),
                    ),
                    productClass: v.pipe(
                      v.string(),
                      v.description('The product class associated with the entitlement'),
                    ),
                    featureTier: v.pipe(
                      v.string(),
                      v.description(
                        'The feature tier associated with the entitlement (null for add-ons)',
                      ),
                    ),
                    isAddOn: v.pipe(
                      v.boolean(),
                      v.description('Whether or not the entitlement is an add-on'),
                    ),
                    isFree: v.pipe(
                      v.boolean(),
                      v.description('Whether or not the entitlement is granted for free'),
                    ),
                  }),
                ),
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
      v.partial(
        v.object({
          skus: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          subscriptionType: v.picklist(['termed', 'unified']),
        }),
      ),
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
                v.array(
                  v.partial(
                    v.object({
                      subscriptionId: v.pipe(v.string(), v.description("Subscription's ID")),
                      name: v.pipe(v.string(), v.description('Subscription name')),
                      description: v.pipe(v.string(), v.description('Subscription description')),
                      status: v.pipe(
                        v.picklist([
                          'active',
                          'canceled',
                          'expired',
                          'inactive',
                          'out_of_compliance',
                        ]),
                        v.description('Subscription status'),
                      ),
                      startDate: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Subscription start date'),
                      ),
                      endDate: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Subscription expiration date'),
                      ),
                      lastUpdatedAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('When the subscription was last changed'),
                      ),
                      webOrderId: v.pipe(v.string(), v.description('Web order id')),
                      type: v.pipe(
                        v.picklist(['enterpriseAgreement', 'termed']),
                        v.description('Subscription type'),
                      ),
                      smartAccount: v.pipe(
                        v.partial(
                          v.object({
                            status: v.pipe(
                              v.string(),
                              v.description('Subscription Smart Account status'),
                            ),
                            account: v.pipe(
                              v.partial(
                                v.object({
                                  id: v.pipe(v.string(), v.description('Smart Account ID')),
                                  name: v.pipe(
                                    v.string(),
                                    v.description('The name of the smart account'),
                                  ),
                                  domain: v.pipe(
                                    v.string(),
                                    v.description('The domain of the Smart Account'),
                                  ),
                                }),
                              ),
                              v.description('Smart Account data'),
                            ),
                          }),
                        ),
                        v.description('Smart Account linkage information'),
                      ),
                      renewalRequested: v.pipe(
                        v.boolean(),
                        v.description('Whether a renewal has been requested for the subscription'),
                      ),
                      productTypes: v.pipe(
                        v.array(
                          v.picklist([
                            'accessManager',
                            'appliance',
                            'camera',
                            'cellularGateway',
                            'sensor',
                            'switch',
                            'systemsManager',
                            'wireless',
                          ]),
                        ),
                        v.description('Products the subscription has entitlements for'),
                      ),
                      entitlements: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              sku: v.pipe(v.string(), v.description('SKU of the required product')),
                              seats: v.pipe(
                                v.partial(
                                  v.object({
                                    assigned: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Number of seats in use'),
                                    ),
                                    available: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Number of seats available for use'),
                                    ),
                                    limit: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Total number of seats provided by this subscription for this sku',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Seat distribution'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Entitlement info'),
                      ),
                      counts: v.pipe(
                        v.partial(
                          v.object({
                            seats: v.pipe(
                              v.partial(
                                v.object({
                                  assigned: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Number of seats in use'),
                                  ),
                                  available: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Number of seats available for use'),
                                  ),
                                  limit: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Total number of seats provided by this subscription',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Seat distribution'),
                            ),
                            networks: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Number of networks bound to this subscription'),
                            ),
                            organizations: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Number of organizations bound to this subscription'),
                            ),
                          }),
                        ),
                        v.description(
                          'Numeric breakdown of network, organizations, entitlement counts',
                        ),
                      ),
                      enterpriseAgreement: v.pipe(
                        v.partial(
                          v.object({
                            suites: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'List of suites included. Empty for non-EA subscriptions.',
                              ),
                            ),
                          }),
                        ),
                        v.description('enterprise agreement details'),
                      ),
                    }),
                  ),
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
      v.object({
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        subscriptionIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        organizationIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])),
          ),
        ),
        productTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
        skus: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(v.string()),
        startDate: v.optional(
          v.union([
            v.partial(
              v.object({
                lt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values less than the given value',
                  ),
                ),
                gt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values greater than the given value',
                  ),
                ),
                lte: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values less than or equal to the given value',
                  ),
                ),
                gte: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values greater than or equal to the given value',
                  ),
                ),
                neq: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values not equal to the given value',
                  ),
                ),
              }),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ]),
        ),
        endDate: v.optional(
          v.union([
            v.partial(
              v.object({
                lt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values less than the given value',
                  ),
                ),
                gt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values greater than the given value',
                  ),
                ),
                lte: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values less than or equal to the given value',
                  ),
                ),
                gte: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values greater than or equal to the given value',
                  ),
                ),
                neq: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values not equal to the given value',
                  ),
                ),
              }),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ]),
        ),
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
                v.partial(
                  v.object({
                    subscriptionId: v.pipe(v.string(), v.description("Subscription's ID")),
                    name: v.pipe(v.string(), v.description('Subscription name')),
                    description: v.pipe(v.string(), v.description('Subscription description')),
                    status: v.pipe(
                      v.picklist([
                        'active',
                        'canceled',
                        'expired',
                        'inactive',
                        'out_of_compliance',
                      ]),
                      v.description('Subscription status'),
                    ),
                    startDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Subscription start date'),
                    ),
                    endDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Subscription expiration date'),
                    ),
                    lastUpdatedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the subscription was last changed'),
                    ),
                    webOrderId: v.pipe(v.string(), v.description('Web order id')),
                    type: v.pipe(
                      v.picklist(['enterpriseAgreement', 'termed']),
                      v.description('Subscription type'),
                    ),
                    smartAccount: v.pipe(
                      v.partial(
                        v.object({
                          status: v.pipe(
                            v.string(),
                            v.description('Subscription Smart Account status'),
                          ),
                          account: v.pipe(
                            v.partial(
                              v.object({
                                id: v.pipe(v.string(), v.description('Smart Account ID')),
                                name: v.pipe(
                                  v.string(),
                                  v.description('The name of the smart account'),
                                ),
                                domain: v.pipe(
                                  v.string(),
                                  v.description('The domain of the Smart Account'),
                                ),
                              }),
                            ),
                            v.description('Smart Account data'),
                          ),
                        }),
                      ),
                      v.description('Smart Account linkage information'),
                    ),
                    renewalRequested: v.pipe(
                      v.boolean(),
                      v.description('Whether a renewal has been requested for the subscription'),
                    ),
                    productTypes: v.pipe(
                      v.array(
                        v.picklist([
                          'accessManager',
                          'appliance',
                          'camera',
                          'cellularGateway',
                          'sensor',
                          'switch',
                          'systemsManager',
                          'wireless',
                        ]),
                      ),
                      v.description('Products the subscription has entitlements for'),
                    ),
                    entitlements: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            sku: v.pipe(v.string(), v.description('SKU of the required product')),
                            seats: v.pipe(
                              v.partial(
                                v.object({
                                  assigned: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Number of seats in use'),
                                  ),
                                  available: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Number of seats available for use'),
                                  ),
                                  limit: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Total number of seats provided by this subscription for this sku',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Seat distribution'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Entitlement info'),
                    ),
                    counts: v.pipe(
                      v.partial(
                        v.object({
                          seats: v.pipe(
                            v.partial(
                              v.object({
                                assigned: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of seats in use'),
                                ),
                                available: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of seats available for use'),
                                ),
                                limit: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Total number of seats provided by this subscription',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Seat distribution'),
                          ),
                          networks: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of networks bound to this subscription'),
                          ),
                          organizations: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of organizations bound to this subscription'),
                          ),
                        }),
                      ),
                      v.description(
                        'Numeric breakdown of network, organizations, entitlement counts',
                      ),
                    ),
                    enterpriseAgreement: v.pipe(
                      v.partial(
                        v.object({
                          suites: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'List of suites included. Empty for non-EA subscriptions.',
                            ),
                          ),
                        }),
                      ),
                      v.description('enterprise agreement details'),
                    ),
                  }),
                ),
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
    validator(
      'query',
      v.partial(
        v.object({
          validate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          claimKey: v.pipe(v.string(), v.description("The subscription's claim key")),
          organizationId: v.pipe(
            v.string(),
            v.description('The id of the organization claiming the subscription'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('Friendly name to identify the subscription')),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('Extra details or notes about the subscription')),
          ),
        }),
        v.metadata({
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
                v.partial(
                  v.object({
                    subscriptionId: v.pipe(v.string(), v.description("Subscription's ID")),
                    name: v.pipe(v.string(), v.description('Subscription name')),
                    description: v.pipe(v.string(), v.description('Subscription description')),
                    status: v.pipe(
                      v.picklist([
                        'active',
                        'canceled',
                        'expired',
                        'inactive',
                        'out_of_compliance',
                      ]),
                      v.description('Subscription status'),
                    ),
                    startDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Subscription start date'),
                    ),
                    endDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Subscription expiration date'),
                    ),
                    lastUpdatedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the subscription was last changed'),
                    ),
                    webOrderId: v.pipe(v.string(), v.description('Web order id')),
                    type: v.pipe(
                      v.picklist(['enterpriseAgreement', 'termed']),
                      v.description('Subscription type'),
                    ),
                    smartAccount: v.pipe(
                      v.partial(
                        v.object({
                          status: v.pipe(
                            v.string(),
                            v.description('Subscription Smart Account status'),
                          ),
                          account: v.pipe(
                            v.partial(
                              v.object({
                                id: v.pipe(v.string(), v.description('Smart Account ID')),
                                name: v.pipe(
                                  v.string(),
                                  v.description('The name of the smart account'),
                                ),
                                domain: v.pipe(
                                  v.string(),
                                  v.description('The domain of the Smart Account'),
                                ),
                              }),
                            ),
                            v.description('Smart Account data'),
                          ),
                        }),
                      ),
                      v.description('Smart Account linkage information'),
                    ),
                    renewalRequested: v.pipe(
                      v.boolean(),
                      v.description('Whether a renewal has been requested for the subscription'),
                    ),
                    productTypes: v.pipe(
                      v.array(
                        v.picklist([
                          'accessManager',
                          'appliance',
                          'camera',
                          'cellularGateway',
                          'sensor',
                          'switch',
                          'systemsManager',
                          'wireless',
                        ]),
                      ),
                      v.description('Products the subscription has entitlements for'),
                    ),
                    entitlements: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            sku: v.pipe(v.string(), v.description('SKU of the required product')),
                            seats: v.pipe(
                              v.partial(
                                v.object({
                                  assigned: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Number of seats in use'),
                                  ),
                                  available: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Number of seats available for use'),
                                  ),
                                  limit: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Total number of seats provided by this subscription for this sku',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Seat distribution'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Entitlement info'),
                    ),
                    counts: v.pipe(
                      v.partial(
                        v.object({
                          seats: v.pipe(
                            v.partial(
                              v.object({
                                assigned: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of seats in use'),
                                ),
                                available: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of seats available for use'),
                                ),
                                limit: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Total number of seats provided by this subscription',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Seat distribution'),
                          ),
                          networks: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of networks bound to this subscription'),
                          ),
                          organizations: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of organizations bound to this subscription'),
                          ),
                        }),
                      ),
                      v.description(
                        'Numeric breakdown of network, organizations, entitlement counts',
                      ),
                    ),
                    enterpriseAgreement: v.pipe(
                      v.partial(
                        v.object({
                          suites: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'List of suites included. Empty for non-EA subscriptions.',
                            ),
                          ),
                        }),
                      ),
                      v.description('enterprise agreement details'),
                    ),
                  }),
                ),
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
      v.pipe(
        v.object({ claimKey: v.pipe(v.string(), v.description("The subscription's claim key")) }),
        v.metadata({ examples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] }),
      ),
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
                v.array(
                  v.partial(
                    v.object({
                      subscription: v.pipe(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description("Subscription's ID")),
                            name: v.pipe(
                              v.string(),
                              v.description('Friendly name to identify the subscription'),
                            ),
                            status: v.pipe(
                              v.string(),
                              v.description(
                                'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
                              ),
                            ),
                          }),
                        ),
                        v.description('Subscription details'),
                      ),
                      violations: v.pipe(
                        v.partial(
                          v.object({
                            byProductClass: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    productClass: v.pipe(
                                      v.string(),
                                      v.description('Name of the product class'),
                                    ),
                                    gracePeriodEndsAt: v.pipe(
                                      v.string(),
                                      v.description(
                                        'End date of the grace period in ISO 8601 format',
                                      ),
                                    ),
                                    missing: v.pipe(
                                      v.partial(
                                        v.object({
                                          entitlements: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  sku: v.pipe(
                                                    v.string(),
                                                    v.description('SKU of the required product'),
                                                  ),
                                                  quantity: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Number required'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('List of missing entitlements'),
                                          ),
                                        }),
                                      ),
                                      v.description('Missing entitlements details'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'List of violations by product class that are not compliance',
                              ),
                            ),
                          }),
                        ),
                        v.description('Violations'),
                      ),
                    }),
                  ),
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
      v.object({
        organizationIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        subscriptionIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
                v.partial(
                  v.object({
                    subscriptionId: v.pipe(v.string(), v.description('Subscription ID')),
                    networks: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('Network ID')),
                            name: v.pipe(v.string(), v.description('Network name')),
                          }),
                        ),
                      ),
                      v.description('Unbound networks'),
                    ),
                    errors: v.pipe(v.array(v.string()), v.description('Array of errors if failed')),
                    insufficientEntitlements: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            sku: v.pipe(v.string(), v.description('SKU of the required product')),
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Number required'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'A list of entitlements required to successfully bind the networks to the subscription',
                      ),
                    ),
                  }),
                ),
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
    validator('param', v.object({ subscriptionId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          validate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            networkIds: v.pipe(
              v.array(v.string()),
              v.description('List of network ids to bind to the subscription'),
            ),
          }),
        ),
        v.metadata({ examples: [{ networkIds: ['L_1234', 'N_5678'], validate: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
