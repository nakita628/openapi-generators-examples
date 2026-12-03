import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String.annotate({ description: 'Username' })),
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User email' }),
                    ),
                    lastUsedDashboardAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Last seen active on Dashboard UI' }),
                    ),
                    authentication: Schema.optionalKey(
                      Schema.Struct({
                        mode: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Authentication mode' }),
                        ),
                        api: Schema.optionalKey(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.Struct({
                                created: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description: 'If API key is created for this user',
                                  }),
                                ),
                              }).annotate({ description: 'API key' }),
                            ),
                          }).annotate({ description: 'API authentication' }),
                        ),
                        twoFactor: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'If twoFactor authentication is enabled for this user',
                              }),
                            ),
                          }).annotate({ description: 'TwoFactor authentication' }),
                        ),
                        saml: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'If SAML authentication is enabled for this user',
                              }),
                            ),
                          }).annotate({ description: 'SAML authentication' }),
                        ),
                      }).annotate({ description: 'Authentication info' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      suffix: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Last 4 characters of the API key' }),
                      ),
                      createdAt: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Date that the API key was created',
                        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'API key in plaintext. This value will not be accessible outside of key generation',
                      }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ suffix: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sku: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The SKU identifier of the entitlement',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The user-facing name of the entitlement',
                      }),
                    ),
                    productType: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The product type of the entitlement',
                      }),
                    ),
                    productClass: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The product class associated with the entitlement',
                      }),
                    ),
                    featureTier: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The feature tier associated with the entitlement (null for add-ons)',
                      }),
                    ),
                    isAddOn: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether or not the entitlement is an add-on',
                      }),
                    ),
                    isFree: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether or not the entitlement is granted for free',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skus: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          subscriptionType: Schema.optionalKey(Schema.Literals(['termed', 'unified'])),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      subscriptionId: Schema.optionalKey(
                        Schema.String.annotate({ description: "Subscription's ID" }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Subscription name' }),
                      ),
                      description: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Subscription description' }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'active',
                          'canceled',
                          'expired',
                          'inactive',
                          'out_of_compliance',
                        ]).annotate({ description: 'Subscription status' }),
                      ),
                      startDate: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'Subscription start date' }),
                      ),
                      endDate: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'Subscription expiration date' }),
                      ),
                      lastUpdatedAt: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'When the subscription was last changed' }),
                      ),
                      webOrderId: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Web order id' }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals(['enterpriseAgreement', 'termed']).annotate({
                          description: 'Subscription type',
                        }),
                      ),
                      smartAccount: Schema.optionalKey(
                        Schema.Struct({
                          status: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Subscription Smart Account status',
                            }),
                          ),
                          account: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Smart Account ID' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the smart account',
                                }),
                              ),
                              domain: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The domain of the Smart Account',
                                }),
                              ),
                            }).annotate({ description: 'Smart Account data' }),
                          ),
                        }).annotate({ description: 'Smart Account linkage information' }),
                      ),
                      renewalRequested: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether a renewal has been requested for the subscription',
                        }),
                      ),
                      productTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals([
                            'accessManager',
                            'appliance',
                            'camera',
                            'cellularGateway',
                            'sensor',
                            'switch',
                            'systemsManager',
                            'wireless',
                          ]),
                        ).annotate({
                          description: 'Products the subscription has entitlements for',
                        }),
                      ),
                      entitlements: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            sku: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'SKU of the required product',
                              }),
                            ),
                            seats: Schema.optionalKey(
                              Schema.Struct({
                                assigned: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Number of seats in use',
                                  }),
                                ),
                                available: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Number of seats available for use',
                                  }),
                                ),
                                limit: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Total number of seats provided by this subscription for this sku',
                                  }),
                                ),
                              }).annotate({ description: 'Seat distribution' }),
                            ),
                          }),
                        ).annotate({ description: 'Entitlement info' }),
                      ),
                      counts: Schema.optionalKey(
                        Schema.Struct({
                          seats: Schema.optionalKey(
                            Schema.Struct({
                              assigned: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of seats in use',
                                }),
                              ),
                              available: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of seats available for use',
                                }),
                              ),
                              limit: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Total number of seats provided by this subscription',
                                }),
                              ),
                            }).annotate({ description: 'Seat distribution' }),
                          ),
                          networks: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of networks bound to this subscription',
                            }),
                          ),
                          organizations: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of organizations bound to this subscription',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Numeric breakdown of network, organizations, entitlement counts',
                        }),
                      ),
                      enterpriseAgreement: Schema.optionalKey(
                        Schema.Struct({
                          suites: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'List of suites included. Empty for non-EA subscriptions.',
                            }),
                          ),
                        }).annotate({ description: 'enterprise agreement details' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          subscriptionIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          organizationIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active',
                    'canceled',
                    'expired',
                    'inactive',
                    'out_of_compliance',
                  ]),
                ),
              ),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          skus: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                lt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values less than the given value',
                  }),
                ),
                gt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values greater than the given value',
                  }),
                ),
                lte: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values less than or equal to the given value',
                  }),
                ),
                gte: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values greater than or equal to the given value',
                  }),
                ),
                neq: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values not equal to the given value',
                  }),
                ),
              }),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ]),
          ),
          endDate: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                lt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values less than the given value',
                  }),
                ),
                gt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values greater than the given value',
                  }),
                ),
                lte: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values less than or equal to the given value',
                  }),
                ),
                gte: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values greater than or equal to the given value',
                  }),
                ),
                neq: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values not equal to the given value',
                  }),
                ),
              }),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ]),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    subscriptionId: Schema.optionalKey(
                      Schema.String.annotate({ description: "Subscription's ID" }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Subscription name' }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Subscription description' }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'active',
                        'canceled',
                        'expired',
                        'inactive',
                        'out_of_compliance',
                      ]).annotate({ description: 'Subscription status' }),
                    ),
                    startDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Subscription start date' }),
                    ),
                    endDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Subscription expiration date' }),
                    ),
                    lastUpdatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'When the subscription was last changed' }),
                    ),
                    webOrderId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Web order id' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['enterpriseAgreement', 'termed']).annotate({
                        description: 'Subscription type',
                      }),
                    ),
                    smartAccount: Schema.optionalKey(
                      Schema.Struct({
                        status: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Subscription Smart Account status',
                          }),
                        ),
                        account: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Smart Account ID' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The name of the smart account',
                              }),
                            ),
                            domain: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The domain of the Smart Account',
                              }),
                            ),
                          }).annotate({ description: 'Smart Account data' }),
                        ),
                      }).annotate({ description: 'Smart Account linkage information' }),
                    ),
                    renewalRequested: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether a renewal has been requested for the subscription',
                      }),
                    ),
                    productTypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
                          'accessManager',
                          'appliance',
                          'camera',
                          'cellularGateway',
                          'sensor',
                          'switch',
                          'systemsManager',
                          'wireless',
                        ]),
                      ).annotate({ description: 'Products the subscription has entitlements for' }),
                    ),
                    entitlements: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          sku: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU of the required product' }),
                          ),
                          seats: Schema.optionalKey(
                            Schema.Struct({
                              assigned: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of seats in use',
                                }),
                              ),
                              available: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of seats available for use',
                                }),
                              ),
                              limit: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Total number of seats provided by this subscription for this sku',
                                }),
                              ),
                            }).annotate({ description: 'Seat distribution' }),
                          ),
                        }),
                      ).annotate({ description: 'Entitlement info' }),
                    ),
                    counts: Schema.optionalKey(
                      Schema.Struct({
                        seats: Schema.optionalKey(
                          Schema.Struct({
                            assigned: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of seats in use',
                              }),
                            ),
                            available: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of seats available for use',
                              }),
                            ),
                            limit: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Total number of seats provided by this subscription',
                              }),
                            ),
                          }).annotate({ description: 'Seat distribution' }),
                        ),
                        networks: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of networks bound to this subscription',
                          }),
                        ),
                        organizations: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of organizations bound to this subscription',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Numeric breakdown of network, organizations, entitlement counts',
                      }),
                    ),
                    enterpriseAgreement: Schema.optionalKey(
                      Schema.Struct({
                        suites: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'List of suites included. Empty for non-EA subscriptions.',
                          }),
                        ),
                      }).annotate({ description: 'enterprise agreement details' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claimKey: Schema.String.annotate({ description: "The subscription's claim key" }),
          organizationId: Schema.String.annotate({
            description: 'The id of the organization claiming the subscription',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Friendly name to identify the subscription' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Extra details or notes about the subscription',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    subscriptionId: Schema.optionalKey(
                      Schema.String.annotate({ description: "Subscription's ID" }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Subscription name' }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Subscription description' }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'active',
                        'canceled',
                        'expired',
                        'inactive',
                        'out_of_compliance',
                      ]).annotate({ description: 'Subscription status' }),
                    ),
                    startDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Subscription start date' }),
                    ),
                    endDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Subscription expiration date' }),
                    ),
                    lastUpdatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'When the subscription was last changed' }),
                    ),
                    webOrderId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Web order id' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['enterpriseAgreement', 'termed']).annotate({
                        description: 'Subscription type',
                      }),
                    ),
                    smartAccount: Schema.optionalKey(
                      Schema.Struct({
                        status: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Subscription Smart Account status',
                          }),
                        ),
                        account: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Smart Account ID' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The name of the smart account',
                              }),
                            ),
                            domain: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The domain of the Smart Account',
                              }),
                            ),
                          }).annotate({ description: 'Smart Account data' }),
                        ),
                      }).annotate({ description: 'Smart Account linkage information' }),
                    ),
                    renewalRequested: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether a renewal has been requested for the subscription',
                      }),
                    ),
                    productTypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
                          'accessManager',
                          'appliance',
                          'camera',
                          'cellularGateway',
                          'sensor',
                          'switch',
                          'systemsManager',
                          'wireless',
                        ]),
                      ).annotate({ description: 'Products the subscription has entitlements for' }),
                    ),
                    entitlements: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          sku: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU of the required product' }),
                          ),
                          seats: Schema.optionalKey(
                            Schema.Struct({
                              assigned: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of seats in use',
                                }),
                              ),
                              available: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of seats available for use',
                                }),
                              ),
                              limit: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Total number of seats provided by this subscription for this sku',
                                }),
                              ),
                            }).annotate({ description: 'Seat distribution' }),
                          ),
                        }),
                      ).annotate({ description: 'Entitlement info' }),
                    ),
                    counts: Schema.optionalKey(
                      Schema.Struct({
                        seats: Schema.optionalKey(
                          Schema.Struct({
                            assigned: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of seats in use',
                              }),
                            ),
                            available: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of seats available for use',
                              }),
                            ),
                            limit: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Total number of seats provided by this subscription',
                              }),
                            ),
                          }).annotate({ description: 'Seat distribution' }),
                        ),
                        networks: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of networks bound to this subscription',
                          }),
                        ),
                        organizations: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of organizations bound to this subscription',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Numeric breakdown of network, organizations, entitlement counts',
                      }),
                    ),
                    enterpriseAgreement: Schema.optionalKey(
                      Schema.Struct({
                        suites: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'List of suites included. Empty for non-EA subscriptions.',
                          }),
                        ),
                      }).annotate({ description: 'enterprise agreement details' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claimKey: Schema.String.annotate({ description: "The subscription's claim key" }),
        }).annotate({ jsonSchemaExamples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      subscription: Schema.optionalKey(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: "Subscription's ID" }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Friendly name to identify the subscription',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
                            }),
                          ),
                        }).annotate({ description: 'Subscription details' }),
                      ),
                      violations: Schema.optionalKey(
                        Schema.Struct({
                          byProductClass: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                productClass: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the product class',
                                  }),
                                ),
                                gracePeriodEndsAt: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'End date of the grace period in ISO 8601 format',
                                  }),
                                ),
                                missing: Schema.optionalKey(
                                  Schema.Struct({
                                    entitlements: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          sku: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description: 'SKU of the required product',
                                            }),
                                          ),
                                          quantity: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'Number required',
                                            }),
                                          ),
                                        }),
                                      ).annotate({ description: 'List of missing entitlements' }),
                                    ),
                                  }).annotate({ description: 'Missing entitlements details' }),
                                ),
                              }),
                            ).annotate({
                              description:
                                'List of violations by product class that are not compliance',
                            }),
                          ),
                        }).annotate({ description: 'Violations' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          subscriptionIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    subscriptionId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Subscription ID' }),
                    ),
                    networks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Network ID' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Network name' }),
                          ),
                        }),
                      ).annotate({ description: 'Unbound networks' }),
                    ),
                    errors: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Array of errors if failed',
                      }),
                    ),
                    insufficientEntitlements: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          sku: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU of the required product' }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number required',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'A list of entitlements required to successfully bind the networks to the subscription',
                      }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of network ids to bind to the subscription',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ networkIds: ['L_1234', 'N_5678'], validate: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
