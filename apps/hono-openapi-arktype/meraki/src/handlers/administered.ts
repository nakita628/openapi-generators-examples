import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'name?': type('string').describe('Username'),
                  'email?': type('string').describe('User email'),
                  'lastUsedDashboardAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Last seen active on Dashboard UI'),
                  'authentication?': type({
                    'mode?': type('string').describe('Authentication mode'),
                    'api?': type({
                      'key?': type({
                        'created?': type('boolean').describe('If API key is created for this user'),
                      }).describe('API key'),
                    }).describe('API authentication'),
                    'twoFactor?': type({
                      'enabled?': type('boolean').describe(
                        'If twoFactor authentication is enabled for this user',
                      ),
                    }).describe('TwoFactor authentication'),
                    'saml?': type({
                      'enabled?': type('boolean').describe(
                        'If SAML authentication is enabled for this user',
                      ),
                    }).describe('SAML authentication'),
                  }).describe('Authentication info'),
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
                type(
                  type({
                    'suffix?': type('string').describe('Last 4 characters of the API key'),
                    'createdAt?': type('string').describe('Date that the API key was created'),
                  }),
                ).array(),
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
                type({
                  'key?': type('string').describe(
                    'API key in plaintext. This value will not be accessible outside of key generation',
                  ),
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
    validator('param', type({ suffix: 'string' })),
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
                type({
                  'sku?': type('string').describe('The SKU identifier of the entitlement'),
                  'name?': type('string').describe('The user-facing name of the entitlement'),
                  'productType?': type('string').describe('The product type of the entitlement'),
                  'productClass?': type('string').describe(
                    'The product class associated with the entitlement',
                  ),
                  'featureTier?': type('string').describe(
                    'The feature tier associated with the entitlement (null for add-ons)',
                  ),
                  'isAddOn?': type('boolean').describe(
                    'Whether or not the entitlement is an add-on',
                  ),
                  'isFree?': type('boolean').describe(
                    'Whether or not the entitlement is granted for free',
                  ),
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
      type({
        'skus?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subscriptionType?': "'termed' | 'unified'",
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
                type(
                  type({
                    'subscriptionId?': type('string').describe("Subscription's ID"),
                    'name?': type('string').describe('Subscription name'),
                    'description?': type('string').describe('Subscription description'),
                    'status?': type(
                      "'active' | 'canceled' | 'expired' | 'inactive' | 'out_of_compliance'",
                    ).describe('Subscription status'),
                    'startDate?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Subscription start date'),
                    'endDate?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Subscription expiration date'),
                    'lastUpdatedAt?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the subscription was last changed'),
                    'webOrderId?': type('string').describe('Web order id'),
                    'type?': type("'enterpriseAgreement' | 'termed'").describe('Subscription type'),
                    'smartAccount?': type({
                      'status?': type('string').describe('Subscription Smart Account status'),
                      'account?': type({
                        'id?': type('string').describe('Smart Account ID'),
                        'name?': type('string').describe('The name of the smart account'),
                        'domain?': type('string').describe('The domain of the Smart Account'),
                      }).describe('Smart Account data'),
                    }).describe('Smart Account linkage information'),
                    'renewalRequested?': type('boolean').describe(
                      'Whether a renewal has been requested for the subscription',
                    ),
                    'productTypes?': type(
                      "'accessManager' | 'appliance' | 'camera' | 'cellularGateway' | 'sensor' | 'switch' | 'systemsManager' | 'wireless'",
                    )
                      .array()
                      .describe('Products the subscription has entitlements for'),
                    'entitlements?': type(
                      type({
                        'sku?': type('string').describe('SKU of the required product'),
                        'seats?': type({
                          'assigned?': type('number.integer').describe('Number of seats in use'),
                          'available?': type('number.integer').describe(
                            'Number of seats available for use',
                          ),
                          'limit?': type('number.integer').describe(
                            'Total number of seats provided by this subscription for this sku',
                          ),
                        }).describe('Seat distribution'),
                      }),
                    )
                      .array()
                      .describe('Entitlement info'),
                    'counts?': type({
                      'seats?': type({
                        'assigned?': type('number.integer').describe('Number of seats in use'),
                        'available?': type('number.integer').describe(
                          'Number of seats available for use',
                        ),
                        'limit?': type('number.integer').describe(
                          'Total number of seats provided by this subscription',
                        ),
                      }).describe('Seat distribution'),
                      'networks?': type('number.integer').describe(
                        'Number of networks bound to this subscription',
                      ),
                      'organizations?': type('number.integer').describe(
                        'Number of organizations bound to this subscription',
                      ),
                    }).describe('Numeric breakdown of network, organizations, entitlement counts'),
                    'enterpriseAgreement?': type({
                      'suites?': type('string[]').describe(
                        'List of suites included. Empty for non-EA subscriptions.',
                      ),
                    }).describe('enterprise agreement details'),
                  }),
                ).array(),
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
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'subscriptionIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        organizationIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'active' | 'canceled' | 'expired' | 'inactive' | 'out_of_compliance'").array(),
        ),
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
        'skus?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'startDate?': type(
          type({
            'lt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values less than the given value',
            ),
            'gt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values greater than the given value',
            ),
            'lte?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values less than or equal to the given value',
            ),
            'gte?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values greater than or equal to the given value',
            ),
            'neq?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values not equal to the given value',
            ),
          }),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'endDate?': type(
          type({
            'lt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values less than the given value',
            ),
            'gt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values greater than the given value',
            ),
            'lte?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values less than or equal to the given value',
            ),
            'gte?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values greater than or equal to the given value',
            ),
            'neq?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values not equal to the given value',
            ),
          }),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
                type({
                  'subscriptionId?': type('string').describe("Subscription's ID"),
                  'name?': type('string').describe('Subscription name'),
                  'description?': type('string').describe('Subscription description'),
                  'status?': type(
                    "'active' | 'canceled' | 'expired' | 'inactive' | 'out_of_compliance'",
                  ).describe('Subscription status'),
                  'startDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Subscription start date'),
                  'endDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Subscription expiration date'),
                  'lastUpdatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the subscription was last changed'),
                  'webOrderId?': type('string').describe('Web order id'),
                  'type?': type("'enterpriseAgreement' | 'termed'").describe('Subscription type'),
                  'smartAccount?': type({
                    'status?': type('string').describe('Subscription Smart Account status'),
                    'account?': type({
                      'id?': type('string').describe('Smart Account ID'),
                      'name?': type('string').describe('The name of the smart account'),
                      'domain?': type('string').describe('The domain of the Smart Account'),
                    }).describe('Smart Account data'),
                  }).describe('Smart Account linkage information'),
                  'renewalRequested?': type('boolean').describe(
                    'Whether a renewal has been requested for the subscription',
                  ),
                  'productTypes?': type(
                    "'accessManager' | 'appliance' | 'camera' | 'cellularGateway' | 'sensor' | 'switch' | 'systemsManager' | 'wireless'",
                  )
                    .array()
                    .describe('Products the subscription has entitlements for'),
                  'entitlements?': type(
                    type({
                      'sku?': type('string').describe('SKU of the required product'),
                      'seats?': type({
                        'assigned?': type('number.integer').describe('Number of seats in use'),
                        'available?': type('number.integer').describe(
                          'Number of seats available for use',
                        ),
                        'limit?': type('number.integer').describe(
                          'Total number of seats provided by this subscription for this sku',
                        ),
                      }).describe('Seat distribution'),
                    }),
                  )
                    .array()
                    .describe('Entitlement info'),
                  'counts?': type({
                    'seats?': type({
                      'assigned?': type('number.integer').describe('Number of seats in use'),
                      'available?': type('number.integer').describe(
                        'Number of seats available for use',
                      ),
                      'limit?': type('number.integer').describe(
                        'Total number of seats provided by this subscription',
                      ),
                    }).describe('Seat distribution'),
                    'networks?': type('number.integer').describe(
                      'Number of networks bound to this subscription',
                    ),
                    'organizations?': type('number.integer').describe(
                      'Number of organizations bound to this subscription',
                    ),
                  }).describe('Numeric breakdown of network, organizations, entitlement counts'),
                  'enterpriseAgreement?': type({
                    'suites?': type('string[]').describe(
                      'List of suites included. Empty for non-EA subscriptions.',
                    ),
                  }).describe('enterprise agreement details'),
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
    validator(
      'query',
      type({
        'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        claimKey: type('string').describe("The subscription's claim key"),
        organizationId: type('string').describe(
          'The id of the organization claiming the subscription',
        ),
        'name?': type('string').describe('Friendly name to identify the subscription'),
        'description?': type('string').describe('Extra details or notes about the subscription'),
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
                type({
                  'subscriptionId?': type('string').describe("Subscription's ID"),
                  'name?': type('string').describe('Subscription name'),
                  'description?': type('string').describe('Subscription description'),
                  'status?': type(
                    "'active' | 'canceled' | 'expired' | 'inactive' | 'out_of_compliance'",
                  ).describe('Subscription status'),
                  'startDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Subscription start date'),
                  'endDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Subscription expiration date'),
                  'lastUpdatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the subscription was last changed'),
                  'webOrderId?': type('string').describe('Web order id'),
                  'type?': type("'enterpriseAgreement' | 'termed'").describe('Subscription type'),
                  'smartAccount?': type({
                    'status?': type('string').describe('Subscription Smart Account status'),
                    'account?': type({
                      'id?': type('string').describe('Smart Account ID'),
                      'name?': type('string').describe('The name of the smart account'),
                      'domain?': type('string').describe('The domain of the Smart Account'),
                    }).describe('Smart Account data'),
                  }).describe('Smart Account linkage information'),
                  'renewalRequested?': type('boolean').describe(
                    'Whether a renewal has been requested for the subscription',
                  ),
                  'productTypes?': type(
                    "'accessManager' | 'appliance' | 'camera' | 'cellularGateway' | 'sensor' | 'switch' | 'systemsManager' | 'wireless'",
                  )
                    .array()
                    .describe('Products the subscription has entitlements for'),
                  'entitlements?': type(
                    type({
                      'sku?': type('string').describe('SKU of the required product'),
                      'seats?': type({
                        'assigned?': type('number.integer').describe('Number of seats in use'),
                        'available?': type('number.integer').describe(
                          'Number of seats available for use',
                        ),
                        'limit?': type('number.integer').describe(
                          'Total number of seats provided by this subscription for this sku',
                        ),
                      }).describe('Seat distribution'),
                    }),
                  )
                    .array()
                    .describe('Entitlement info'),
                  'counts?': type({
                    'seats?': type({
                      'assigned?': type('number.integer').describe('Number of seats in use'),
                      'available?': type('number.integer').describe(
                        'Number of seats available for use',
                      ),
                      'limit?': type('number.integer').describe(
                        'Total number of seats provided by this subscription',
                      ),
                    }).describe('Seat distribution'),
                    'networks?': type('number.integer').describe(
                      'Number of networks bound to this subscription',
                    ),
                    'organizations?': type('number.integer').describe(
                      'Number of organizations bound to this subscription',
                    ),
                  }).describe('Numeric breakdown of network, organizations, entitlement counts'),
                  'enterpriseAgreement?': type({
                    'suites?': type('string[]').describe(
                      'List of suites included. Empty for non-EA subscriptions.',
                    ),
                  }).describe('enterprise agreement details'),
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
    validator('json', type({ claimKey: type('string').describe("The subscription's claim key") })),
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
                type(
                  type({
                    'subscription?': type({
                      'id?': type('string').describe("Subscription's ID"),
                      'name?': type('string').describe(
                        'Friendly name to identify the subscription',
                      ),
                      'status?': type('string').describe(
                        'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
                      ),
                    }).describe('Subscription details'),
                    'violations?': type({
                      'byProductClass?': type(
                        type({
                          'productClass?': type('string').describe('Name of the product class'),
                          'gracePeriodEndsAt?': type('string').describe(
                            'End date of the grace period in ISO 8601 format',
                          ),
                          'missing?': type({
                            'entitlements?': type(
                              type({
                                'sku?': type('string').describe('SKU of the required product'),
                                'quantity?': type('number.integer').describe('Number required'),
                              }),
                            )
                              .array()
                              .describe('List of missing entitlements'),
                          }).describe('Missing entitlements details'),
                        }),
                      )
                        .array()
                        .describe('List of violations by product class that are not compliance'),
                    }).describe('Violations'),
                  }),
                ).array(),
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
      type({
        organizationIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subscriptionIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
                type({
                  'subscriptionId?': type('string').describe('Subscription ID'),
                  'networks?': type(
                    type({
                      'id?': type('string').describe('Network ID'),
                      'name?': type('string').describe('Network name'),
                    }),
                  )
                    .array()
                    .describe('Unbound networks'),
                  'errors?': type('string[]').describe('Array of errors if failed'),
                  'insufficientEntitlements?': type(
                    type({
                      'sku?': type('string').describe('SKU of the required product'),
                      'quantity?': type('number.integer').describe('Number required'),
                    }),
                  )
                    .array()
                    .describe(
                      'A list of entitlements required to successfully bind the networks to the subscription',
                    ),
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
    validator('param', type({ subscriptionId: 'string' })),
    validator(
      'query',
      type({
        'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'networkIds?': type('string[]').describe('List of network ids to bind to the subscription'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
