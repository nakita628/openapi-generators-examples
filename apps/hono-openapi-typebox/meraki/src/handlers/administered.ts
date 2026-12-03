import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
                toStandardSchemaV1(
                  Type.Object({
                    name: Type.Optional(Type.String({ description: 'Username' })),
                    email: Type.Optional(Type.String({ description: 'User email' })),
                    lastUsedDashboardAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Last seen active on Dashboard UI',
                      }),
                    ),
                    authentication: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(Type.String({ description: 'Authentication mode' })),
                          api: Type.Optional(
                            Type.Object(
                              {
                                key: Type.Optional(
                                  Type.Object(
                                    {
                                      created: Type.Optional(
                                        Type.Boolean({
                                          description: 'If API key is created for this user',
                                        }),
                                      ),
                                    },
                                    { description: 'API key' },
                                  ),
                                ),
                              },
                              { description: 'API authentication' },
                            ),
                          ),
                          twoFactor: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'If twoFactor authentication is enabled for this user',
                                  }),
                                ),
                              },
                              { description: 'TwoFactor authentication' },
                            ),
                          ),
                          saml: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description: 'If SAML authentication is enabled for this user',
                                  }),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      suffix: Type.Optional(
                        Type.String({ description: 'Last 4 characters of the API key' }),
                      ),
                      createdAt: Type.Optional(
                        Type.String({ description: 'Date that the API key was created' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    key: Type.Optional(
                      Type.String({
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
    validator('param', toStandardSchemaV1(Type.Object({ suffix: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    sku: Type.Optional(
                      Type.String({ description: 'The SKU identifier of the entitlement' }),
                    ),
                    name: Type.Optional(
                      Type.String({ description: 'The user-facing name of the entitlement' }),
                    ),
                    productType: Type.Optional(
                      Type.String({ description: 'The product type of the entitlement' }),
                    ),
                    productClass: Type.Optional(
                      Type.String({
                        description: 'The product class associated with the entitlement',
                      }),
                    ),
                    featureTier: Type.Optional(
                      Type.String({
                        description:
                          'The feature tier associated with the entitlement (null for add-ons)',
                      }),
                    ),
                    isAddOn: Type.Optional(
                      Type.Boolean({ description: 'Whether or not the entitlement is an add-on' }),
                    ),
                    isFree: Type.Optional(
                      Type.Boolean({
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
      toStandardSchemaV1(
        Type.Object({
          skus: Type.Optional(Type.Array(Type.String())),
          subscriptionType: Type.Optional(
            Type.Union([Type.Literal('termed'), Type.Literal('unified')]),
          ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      subscriptionId: Type.Optional(
                        Type.String({ description: "Subscription's ID" }),
                      ),
                      name: Type.Optional(Type.String({ description: 'Subscription name' })),
                      description: Type.Optional(
                        Type.String({ description: 'Subscription description' }),
                      ),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('active'),
                            Type.Literal('canceled'),
                            Type.Literal('expired'),
                            Type.Literal('inactive'),
                            Type.Literal('out_of_compliance'),
                          ],
                          { description: 'Subscription status' },
                        ),
                      ),
                      startDate: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Subscription start date',
                        }),
                      ),
                      endDate: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'Subscription expiration date',
                        }),
                      ),
                      lastUpdatedAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'When the subscription was last changed',
                        }),
                      ),
                      webOrderId: Type.Optional(Type.String({ description: 'Web order id' })),
                      type: Type.Optional(
                        Type.Union([Type.Literal('enterpriseAgreement'), Type.Literal('termed')], {
                          description: 'Subscription type',
                        }),
                      ),
                      smartAccount: Type.Optional(
                        Type.Object(
                          {
                            status: Type.Optional(
                              Type.String({ description: 'Subscription Smart Account status' }),
                            ),
                            account: Type.Optional(
                              Type.Object(
                                {
                                  id: Type.Optional(
                                    Type.String({ description: 'Smart Account ID' }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({ description: 'The name of the smart account' }),
                                  ),
                                  domain: Type.Optional(
                                    Type.String({ description: 'The domain of the Smart Account' }),
                                  ),
                                },
                                { description: 'Smart Account data' },
                              ),
                            ),
                          },
                          { description: 'Smart Account linkage information' },
                        ),
                      ),
                      renewalRequested: Type.Optional(
                        Type.Boolean({
                          description: 'Whether a renewal has been requested for the subscription',
                        }),
                      ),
                      productTypes: Type.Optional(
                        Type.Array(
                          Type.Union([
                            Type.Literal('accessManager'),
                            Type.Literal('appliance'),
                            Type.Literal('camera'),
                            Type.Literal('cellularGateway'),
                            Type.Literal('sensor'),
                            Type.Literal('switch'),
                            Type.Literal('systemsManager'),
                            Type.Literal('wireless'),
                          ]),
                          { description: 'Products the subscription has entitlements for' },
                        ),
                      ),
                      entitlements: Type.Optional(
                        Type.Array(
                          Type.Object({
                            sku: Type.Optional(
                              Type.String({ description: 'SKU of the required product' }),
                            ),
                            seats: Type.Optional(
                              Type.Object(
                                {
                                  assigned: Type.Optional(
                                    Type.Integer({ description: 'Number of seats in use' }),
                                  ),
                                  available: Type.Optional(
                                    Type.Integer({
                                      description: 'Number of seats available for use',
                                    }),
                                  ),
                                  limit: Type.Optional(
                                    Type.Integer({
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
                      counts: Type.Optional(
                        Type.Object(
                          {
                            seats: Type.Optional(
                              Type.Object(
                                {
                                  assigned: Type.Optional(
                                    Type.Integer({ description: 'Number of seats in use' }),
                                  ),
                                  available: Type.Optional(
                                    Type.Integer({
                                      description: 'Number of seats available for use',
                                    }),
                                  ),
                                  limit: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'Total number of seats provided by this subscription',
                                    }),
                                  ),
                                },
                                { description: 'Seat distribution' },
                              ),
                            ),
                            networks: Type.Optional(
                              Type.Integer({
                                description: 'Number of networks bound to this subscription',
                              }),
                            ),
                            organizations: Type.Optional(
                              Type.Integer({
                                description: 'Number of organizations bound to this subscription',
                              }),
                            ),
                          },
                          {
                            description:
                              'Numeric breakdown of network, organizations, entitlement counts',
                          },
                        ),
                      ),
                      enterpriseAgreement: Type.Optional(
                        Type.Object(
                          {
                            suites: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  'List of suites included. Empty for non-EA subscriptions.',
                              }),
                            ),
                          },
                          { description: 'enterprise agreement details' },
                        ),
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
      toStandardSchemaV1(
        Type.Object({
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startingAfter: Type.Optional(Type.String()),
          endingBefore: Type.Optional(Type.String()),
          subscriptionIds: Type.Optional(Type.Array(Type.String())),
          organizationIds: Type.Array(Type.String()),
          statuses: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active'),
                Type.Literal('canceled'),
                Type.Literal('expired'),
                Type.Literal('inactive'),
                Type.Literal('out_of_compliance'),
              ]),
            ),
          ),
          productTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('appliance'),
                Type.Literal('camera'),
                Type.Literal('campusGateway'),
                Type.Literal('cellularGateway'),
                Type.Literal('secureConnect'),
                Type.Literal('sensor'),
                Type.Literal('switch'),
                Type.Literal('systemsManager'),
                Type.Literal('wireless'),
                Type.Literal('wirelessController'),
              ]),
            ),
          ),
          skus: Type.Optional(Type.Array(Type.String())),
          name: Type.Optional(Type.String()),
          startDate: Type.Optional(
            Type.Union([
              Type.Object({
                lt: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values less than the given value',
                  }),
                ),
                gt: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values greater than the given value',
                  }),
                ),
                lte: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values less than or equal to the given value',
                  }),
                ),
                gte: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values greater than or equal to the given value',
                  }),
                ),
                neq: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values not equal to the given value',
                  }),
                ),
              }),
              Type.String({ format: 'date-time' }),
            ]),
          ),
          endDate: Type.Optional(
            Type.Union([
              Type.Object({
                lt: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values less than the given value',
                  }),
                ),
                gt: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values greater than the given value',
                  }),
                ),
                lte: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values less than or equal to the given value',
                  }),
                ),
                gte: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values greater than or equal to the given value',
                  }),
                ),
                neq: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'comparative operator used to filter for all values not equal to the given value',
                  }),
                ),
              }),
              Type.String({ format: 'date-time' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    subscriptionId: Type.Optional(
                      Type.String({ description: "Subscription's ID" }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Subscription name' })),
                    description: Type.Optional(
                      Type.String({ description: 'Subscription description' }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('active'),
                          Type.Literal('canceled'),
                          Type.Literal('expired'),
                          Type.Literal('inactive'),
                          Type.Literal('out_of_compliance'),
                        ],
                        { description: 'Subscription status' },
                      ),
                    ),
                    startDate: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Subscription start date' }),
                    ),
                    endDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Subscription expiration date',
                      }),
                    ),
                    lastUpdatedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'When the subscription was last changed',
                      }),
                    ),
                    webOrderId: Type.Optional(Type.String({ description: 'Web order id' })),
                    type: Type.Optional(
                      Type.Union([Type.Literal('enterpriseAgreement'), Type.Literal('termed')], {
                        description: 'Subscription type',
                      }),
                    ),
                    smartAccount: Type.Optional(
                      Type.Object(
                        {
                          status: Type.Optional(
                            Type.String({ description: 'Subscription Smart Account status' }),
                          ),
                          account: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String({ description: 'Smart Account ID' })),
                                name: Type.Optional(
                                  Type.String({ description: 'The name of the smart account' }),
                                ),
                                domain: Type.Optional(
                                  Type.String({ description: 'The domain of the Smart Account' }),
                                ),
                              },
                              { description: 'Smart Account data' },
                            ),
                          ),
                        },
                        { description: 'Smart Account linkage information' },
                      ),
                    ),
                    renewalRequested: Type.Optional(
                      Type.Boolean({
                        description: 'Whether a renewal has been requested for the subscription',
                      }),
                    ),
                    productTypes: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('accessManager'),
                          Type.Literal('appliance'),
                          Type.Literal('camera'),
                          Type.Literal('cellularGateway'),
                          Type.Literal('sensor'),
                          Type.Literal('switch'),
                          Type.Literal('systemsManager'),
                          Type.Literal('wireless'),
                        ]),
                        { description: 'Products the subscription has entitlements for' },
                      ),
                    ),
                    entitlements: Type.Optional(
                      Type.Array(
                        Type.Object({
                          sku: Type.Optional(
                            Type.String({ description: 'SKU of the required product' }),
                          ),
                          seats: Type.Optional(
                            Type.Object(
                              {
                                assigned: Type.Optional(
                                  Type.Integer({ description: 'Number of seats in use' }),
                                ),
                                available: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of seats available for use',
                                  }),
                                ),
                                limit: Type.Optional(
                                  Type.Integer({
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
                    counts: Type.Optional(
                      Type.Object(
                        {
                          seats: Type.Optional(
                            Type.Object(
                              {
                                assigned: Type.Optional(
                                  Type.Integer({ description: 'Number of seats in use' }),
                                ),
                                available: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of seats available for use',
                                  }),
                                ),
                                limit: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Total number of seats provided by this subscription',
                                  }),
                                ),
                              },
                              { description: 'Seat distribution' },
                            ),
                          ),
                          networks: Type.Optional(
                            Type.Integer({
                              description: 'Number of networks bound to this subscription',
                            }),
                          ),
                          organizations: Type.Optional(
                            Type.Integer({
                              description: 'Number of organizations bound to this subscription',
                            }),
                          ),
                        },
                        {
                          description:
                            'Numeric breakdown of network, organizations, entitlement counts',
                        },
                      ),
                    ),
                    enterpriseAgreement: Type.Optional(
                      Type.Object(
                        {
                          suites: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of suites included. Empty for non-EA subscriptions.',
                            }),
                          ),
                        },
                        { description: 'enterprise agreement details' },
                      ),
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
      toStandardSchemaV1(
        Type.Object({
          validate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            claimKey: Type.String({ description: "The subscription's claim key" }),
            organizationId: Type.String({
              description: 'The id of the organization claiming the subscription',
            }),
            name: Type.Optional(
              Type.String({ description: 'Friendly name to identify the subscription' }),
            ),
            description: Type.Optional(
              Type.String({ description: 'Extra details or notes about the subscription' }),
            ),
          },
          {
            examples: [
              {
                validate: true,
                claimKey: 'S2345-6789A-BCDEF-GHJKM',
                organizationId: '12345678910',
                name: 'Corporate subscription',
                description: 'Subscription for all main offices',
              },
            ],
          },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    subscriptionId: Type.Optional(
                      Type.String({ description: "Subscription's ID" }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Subscription name' })),
                    description: Type.Optional(
                      Type.String({ description: 'Subscription description' }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('active'),
                          Type.Literal('canceled'),
                          Type.Literal('expired'),
                          Type.Literal('inactive'),
                          Type.Literal('out_of_compliance'),
                        ],
                        { description: 'Subscription status' },
                      ),
                    ),
                    startDate: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Subscription start date' }),
                    ),
                    endDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Subscription expiration date',
                      }),
                    ),
                    lastUpdatedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'When the subscription was last changed',
                      }),
                    ),
                    webOrderId: Type.Optional(Type.String({ description: 'Web order id' })),
                    type: Type.Optional(
                      Type.Union([Type.Literal('enterpriseAgreement'), Type.Literal('termed')], {
                        description: 'Subscription type',
                      }),
                    ),
                    smartAccount: Type.Optional(
                      Type.Object(
                        {
                          status: Type.Optional(
                            Type.String({ description: 'Subscription Smart Account status' }),
                          ),
                          account: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String({ description: 'Smart Account ID' })),
                                name: Type.Optional(
                                  Type.String({ description: 'The name of the smart account' }),
                                ),
                                domain: Type.Optional(
                                  Type.String({ description: 'The domain of the Smart Account' }),
                                ),
                              },
                              { description: 'Smart Account data' },
                            ),
                          ),
                        },
                        { description: 'Smart Account linkage information' },
                      ),
                    ),
                    renewalRequested: Type.Optional(
                      Type.Boolean({
                        description: 'Whether a renewal has been requested for the subscription',
                      }),
                    ),
                    productTypes: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('accessManager'),
                          Type.Literal('appliance'),
                          Type.Literal('camera'),
                          Type.Literal('cellularGateway'),
                          Type.Literal('sensor'),
                          Type.Literal('switch'),
                          Type.Literal('systemsManager'),
                          Type.Literal('wireless'),
                        ]),
                        { description: 'Products the subscription has entitlements for' },
                      ),
                    ),
                    entitlements: Type.Optional(
                      Type.Array(
                        Type.Object({
                          sku: Type.Optional(
                            Type.String({ description: 'SKU of the required product' }),
                          ),
                          seats: Type.Optional(
                            Type.Object(
                              {
                                assigned: Type.Optional(
                                  Type.Integer({ description: 'Number of seats in use' }),
                                ),
                                available: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of seats available for use',
                                  }),
                                ),
                                limit: Type.Optional(
                                  Type.Integer({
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
                    counts: Type.Optional(
                      Type.Object(
                        {
                          seats: Type.Optional(
                            Type.Object(
                              {
                                assigned: Type.Optional(
                                  Type.Integer({ description: 'Number of seats in use' }),
                                ),
                                available: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of seats available for use',
                                  }),
                                ),
                                limit: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Total number of seats provided by this subscription',
                                  }),
                                ),
                              },
                              { description: 'Seat distribution' },
                            ),
                          ),
                          networks: Type.Optional(
                            Type.Integer({
                              description: 'Number of networks bound to this subscription',
                            }),
                          ),
                          organizations: Type.Optional(
                            Type.Integer({
                              description: 'Number of organizations bound to this subscription',
                            }),
                          ),
                        },
                        {
                          description:
                            'Numeric breakdown of network, organizations, entitlement counts',
                        },
                      ),
                    ),
                    enterpriseAgreement: Type.Optional(
                      Type.Object(
                        {
                          suites: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of suites included. Empty for non-EA subscriptions.',
                            }),
                          ),
                        },
                        { description: 'enterprise agreement details' },
                      ),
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
      toStandardSchemaV1(
        Type.Object(
          { claimKey: Type.String({ description: "The subscription's claim key" }) },
          { examples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] },
        ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      subscription: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Optional(Type.String({ description: "Subscription's ID" })),
                            name: Type.Optional(
                              Type.String({
                                description: 'Friendly name to identify the subscription',
                              }),
                            ),
                            status: Type.Optional(
                              Type.String({
                                description:
                                  'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
                              }),
                            ),
                          },
                          { description: 'Subscription details' },
                        ),
                      ),
                      violations: Type.Optional(
                        Type.Object(
                          {
                            byProductClass: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  productClass: Type.Optional(
                                    Type.String({ description: 'Name of the product class' }),
                                  ),
                                  gracePeriodEndsAt: Type.Optional(
                                    Type.String({
                                      description:
                                        'End date of the grace period in ISO 8601 format',
                                    }),
                                  ),
                                  missing: Type.Optional(
                                    Type.Object(
                                      {
                                        entitlements: Type.Optional(
                                          Type.Array(
                                            Type.Object({
                                              sku: Type.Optional(
                                                Type.String({
                                                  description: 'SKU of the required product',
                                                }),
                                              ),
                                              quantity: Type.Optional(
                                                Type.Integer({ description: 'Number required' }),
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
                                {
                                  description:
                                    'List of violations by product class that are not compliance',
                                },
                              ),
                            ),
                          },
                          { description: 'Violations' },
                        ),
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
      toStandardSchemaV1(
        Type.Object({
          organizationIds: Type.Array(Type.String()),
          subscriptionIds: Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(
                  Type.Object({
                    subscriptionId: Type.Optional(Type.String({ description: 'Subscription ID' })),
                    networks: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Network ID' })),
                          name: Type.Optional(Type.String({ description: 'Network name' })),
                        }),
                        { description: 'Unbound networks' },
                      ),
                    ),
                    errors: Type.Optional(
                      Type.Array(Type.String(), { description: 'Array of errors if failed' }),
                    ),
                    insufficientEntitlements: Type.Optional(
                      Type.Array(
                        Type.Object({
                          sku: Type.Optional(
                            Type.String({ description: 'SKU of the required product' }),
                          ),
                          quantity: Type.Optional(Type.Integer({ description: 'Number required' })),
                        }),
                        {
                          description:
                            'A list of entitlements required to successfully bind the networks to the subscription',
                        },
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
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          validate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            networkIds: Type.Optional(
              Type.Array(Type.String(), {
                description: 'List of network ids to bind to the subscription',
              }),
            ),
          },
          { examples: [{ networkIds: ['L_1234', 'N_5678'], validate: true }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
