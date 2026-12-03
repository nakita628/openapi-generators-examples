import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorModelSchema, GetSsoTokenSchema, ErrorModelResponse } from '../components'

export const corporateHandler = new Hono()
  .post(
    '/corporate/group',
    describeRoute({
      description: 'This endpoint allows to create a group of sub-accounts',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: '659xxxxxxxxxxxxxxxx6ef9c8' } } },
              schema: resolver(type({ 'id?': 'string' })),
            },
          },
          description: 'Group ID',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Bad request',
        },
      },
      summary: 'Create a new group of sub-accounts',
      tags: ['Master account'],
    }),
    validator(
      'json',
      type({
        groupName: type('string').describe('The name of the group of sub-accounts'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be included in the group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/group/unlink/:groupId/subAccounts',
    describeRoute({
      description: 'This endpoint allows you to remove a sub-organization from a group.',
      responses: {
        '204': { content: {}, description: 'SubAccounts removed from the group' },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 'invalid_parameter',
                message: 'subAccountIds should be array of numeric ids only',
              },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Delete sub-account from group',
      tags: ['Master account'],
    }),
    validator('param', type({ groupId: 'string' })),
    validator(
      'json',
      type({
        subAccountIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of sub-account ids'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/group/:id',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a specific group’s information such as\nthe list of sub-organizations and the user associated with the group.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                group: {
                  createdAt: '2024-02-09T06:14:40+00:00',
                  groupName: 'My group',
                  id: '5f926dba72a405440a4efc97',
                },
                'sub-accounts': [
                  {
                    companyName: 'My sub organization',
                    createdAt: '2024-02-09T06:14:40+00:00',
                    id: 7866556,
                  },
                  {
                    companyName: 'Your sub organization',
                    createdAt: '2024-01-05T03:11:40+00:00',
                    id: 6563051,
                  },
                ],
                users: [
                  { email: 'my-user@my-org.com', firstName: 'John', lastName: 'Smith' },
                  { email: 'your-user@your-org.com' },
                ],
              },
              schema: resolver(
                type({
                  'group?': type({
                    'createdAt?': type('string').describe('Group creation date'),
                    'groupName?': type('string').describe('Name of the group'),
                    'id?': type('string').describe('Group id'),
                  }),
                  'sub-accounts?': type(
                    type({
                      'companyName?': type('string').describe(
                        'Name of the sub-account organzation',
                      ),
                      'createdAt?': type('string').describe(
                        'Creation date of the sub-account organzation',
                      ),
                      'id?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Id of the sub-account organzation'),
                    }),
                  ).array(),
                  'users?': type(
                    type({
                      'email?': type('string').describe('Email address of the user'),
                      'firstName?': type('string').describe('First name of the user'),
                      'lastName?': type('string').describe('Last name of the user'),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'Group details',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'GET a group details',
      tags: ['Master account'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/group/:id',
    describeRoute({
      description: 'This endpoint allows to update a group of sub-accounts',
      responses: {
        '204': { content: {}, description: 'Group details updated' },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Update a group of sub-accounts',
      tags: ['Master account'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'groupName?': type('string').describe('The name of the group of sub-accounts'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be included in the group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/group/:id',
    describeRoute({
      description:
        'This endpoint allows you to delete a group of sub-organizations. When a\ngroup is deleted, the sub-organizations are no longer part of this group.\nThe users associated with the group are no longer associated with the group\nonce deleted.',
      responses: {
        '204': { description: 'Group deleted' },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Delete a group',
      tags: ['Master account'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/groups',
    describeRoute({
      description: 'This endpoint allows you to list all groups created on your Admin account.',
      operationId: 'getSubAccountGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { groupName: 'My group 1', id: 'd3b142c709d6ed67ef1cd903' },
                { groupName: 'My group 2', id: 'a5b192a709d6ed67ef8fd922' },
                { groupName: 'My group 3', id: 'bbb142c709d6ed67ef1cd910' },
              ],
              schema: resolver(
                type(
                  type({
                    'groupName?': type('string').describe('The name of the group of sub-accounts'),
                    'id?': type('string').describe('Unique id of the group'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'list of all the sub-account groups',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Get the list of groups',
      tags: ['Master account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/invited/users',
    describeRoute({
      description:
        'This endpoint allows you to list all Admin users of your Admin account. You\ncan filter users by type (active or pending) and paginate results using\noffset and limit.',
      operationId: 'getCorporateInvitedUsersList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    users: [
                      {
                        email: 'master-user2@company.com',
                        feature_access: {
                          analytics: [
                            'download_data',
                            'create_alerts',
                            'my_looks',
                            'explore_create',
                          ],
                          api_keys: ['all'],
                          apps_management: ['none'],
                          create_sub_organizations: ['all'],
                          manage_sub_organizations: ['all'],
                          my_plan: ['all', 'all'],
                          sub_organization_groups: ['create', 'edit_delete'],
                          user_management: ['none'],
                        },
                        groups: [
                          { id: '65b1f22c09d6ed67ef1cd123,', name: 'Test Group1' },
                          { id: '43b1f16c09db4d67af1cd342,', name: 'Test Group2' },
                        ],
                        is_owner: false,
                        status: 'active',
                      },
                      {
                        email: 'master-user3@company.com',
                        feature_access: {
                          analytics: ['create_alerts', 'my_looks'],
                          api_keys: ['none'],
                          apps_management: ['all'],
                          create_sub_organizations: ['all'],
                          manage_sub_organizations: ['all'],
                          my_plan: ['none', 'none'],
                          sub_organization_groups: ['edit_delete'],
                          user_management: ['all'],
                        },
                        groups: [],
                        is_owner: false,
                        status: 'active',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'users?': type(
                    type({
                      email: type('string').describe('Email address of the user.'),
                      feature_access: type({
                        'analytics?': type('string[]').describe(
                          'Analytics dashboard accessibility',
                        ),
                        'api_keys?': type('string[]').describe('Api keys accessiblity.'),
                        'apps_management?': type('string[]').describe(
                          'Apps management accessiblity | Not available in\nENTv2',
                        ),
                        'create_sub_organizations?': type('string[]').describe(
                          'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                        ),
                        'manage_sub_organizations?': type('string[]').describe(
                          'Authorization to manage and access sub-organizations\nin the admin account.',
                        ),
                        'my_plan?': type('string[]').describe('My plan accessiblity.'),
                        'sub_organization_groups?': type('string[]').describe(
                          'Group creation, modification or deletion\naccessibility',
                        ),
                        'user_management?': type('string[]').describe(
                          'User management accessiblity.',
                        ),
                      }).describe(
                        'Feature accessiblity given to the user. (Required only\nif status is active)',
                      ),
                      groups: type({
                        'id?': type('string').describe('group id'),
                        'name?': type('string').describe('group name'),
                      }).describe('Admin user groups list'),
                      is_owner: type('string').describe(
                        'Flag for indicating is user owner of the organization.',
                      ),
                      status: type('string').describe('Status of the invited user.'),
                    }),
                  )
                    .array()
                    .describe('Get invited users list'),
                }),
              ),
            },
          },
          description: 'list of all admin users',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Get the list of all admin users',
      tags: ['Master account'],
    }),
    validator(
      'query',
      type({
        'type?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/ip',
    describeRoute({
      description:
        'This endpoint allows you to retrieve the list of active IPs on your Admin\naccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { domain: 'example.com', ip: '192.168.1.1', transactional: true },
                    { domain: 'example.com', ip: '192.168.1.2', transactional: false },
                  ],
                },
              },
              schema: resolver(
                type(
                  type({ 'domain?': 'string', 'ip?': 'string', 'transactional?': 'boolean' }),
                ).array(),
              ),
            },
          },
          description: 'List of all IPs',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'List of all IPs',
      tags: ['Master account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/masterAccount',
    describeRoute({
      description: 'This endpoint will provide the details of the master account.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                billingInfo: {
                  address: {
                    countryCode: 'IN',
                    locality: 'Pandav Nagar, New Delhi',
                    postalCode: '560048',
                    stateCode: 'UP',
                    streetAddress: 'C-92',
                  },
                  companyName: 'Corp Sample 1-1',
                  email: 'sample@example.com',
                  name: { familyName: 'Pandit', givenName: 'Uday' },
                },
                companyName: 'Corp Sample 1-1',
                currencyCode: 'INR',
                email: 'sample@example.com',
                id: 1003286,
                planInfo: {
                  currencyCode: 'INR',
                  features: [
                    { name: 'MULTI_USER', quantity: 10, remaining: 0, unitValue: 1, used: 15 },
                    {
                      name: 'ADVANCED_REPORTING',
                      quantity: 12,
                      remaining: 11,
                      unitValue: 1,
                      used: 1,
                    },
                    { name: 'INBOX', quantity: 10, remaining: 0, unitValue: 1, used: 10 },
                    { name: 'LANDING_PAGE', quantity: 10, remaining: 0, unitValue: 5, used: 11 },
                    {
                      name: 'RECURRING_CREDITS',
                      quantity: 500,
                      remaining: 499,
                      unitValue: 1,
                      used: 1,
                    },
                  ],
                  nextBillingAt: 1637739295,
                  planPeriod: 'month',
                  price: 2100,
                  subAccounts: 15,
                },
                timezone: 'Europe/Paris',
              },
              schema: resolver(
                type({
                  'billingInfo?': type({
                    'address?': type({
                      'countryCode?': type('string').describe('Country code'),
                      'locality?': type('string').describe('Locality'),
                      'postalCode?': type('string').describe('Postal code'),
                      'stateCode?': type('string').describe('State code'),
                      'streetAddress?': type('string').describe('Street address'),
                    }).describe('Billing address of master account'),
                    'companyName?': type('string').describe('Company name of master account'),
                    'email?': type('string').describe('Billing email id of master account'),
                    'name?': type({
                      'familyName?': type('string').describe('Last name for billing'),
                      'givenName?': type('string').describe('First name for billing'),
                    }).describe('Billing name of master account holder'),
                  }).describe('Billing details of the master account organization'),
                  'companyName?': type('string').describe(
                    'Company name of master account organization',
                  ),
                  'currencyCode?': type('string').describe(
                    'Currency code of the master account organization',
                  ),
                  'email?': type('string').describe('Email id of master account'),
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Unique identifier of the master account organization'),
                  'planInfo?': type({
                    'currencyCode?': type('string').describe('Plan currency'),
                    'features?': type(
                      type({
                        'name?': type('string').describe('Name of the feature'),
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity provided in the plan'),
                        'quantityWithOverages?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                          ),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity remaining in the plan'),
                        'unitValue?': type('string').describe('Unit value of the feature'),
                        'used?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity consumed by master'),
                        'usedOverages?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                          ),
                      }),
                    )
                      .array()
                      .describe('List of provided features in the plan'),
                    'nextBillingAt?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Timestamp of next billing date'),
                    'planPeriod?': type("'month' | 'year'").describe('Plan period type'),
                    'price?': type('number').describe('Plan amount'),
                    'subAccounts?': type('number.integer').describe('Number of sub-accounts'),
                  }).describe('Plan details'),
                  'timezone?': type('string').describe(
                    'Timezone of the master account organization',
                  ),
                }),
              ),
            },
          },
          description: 'Master account details',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get the details of requested master account',
      tags: ['Master account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/ssoToken',
    describeRoute({
      description:
        'This endpoint generates an SSO token to authenticate and access the admin\naccount using the endpoint\nhttps://account-app.brevo.com/account/login/corporate/sso/[token], where\n[token] will be replaced by the actual token.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { token: '5cadaxxxxxxxxxxxxxxxxxxxx5a179f85a0' } } },
              schema: resolver(GetSsoTokenSchema),
            },
          },
          description: 'Session token',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid email address' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: { value: { code: 'permission_denied', message: 'Access forbidden.' } },
              },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Current account is not an admin account',
        },
      },
      summary: 'Generate SSO token to access admin account',
      tags: ['Master account'],
    }),
    validator('json', type({ email: type('string').describe('User email of admin account') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount',
    describeRoute({
      description:
        'This endpoint will provide the list all the sub-accounts of the master\naccount.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 3,
                    subAccounts: [
                      {
                        active: 'true,',
                        companyName: 'Company1',
                        createdAt: 1631523176,
                        groups: [
                          { id: '5f8f8c3b5f56a02d4433b3a8', name: 'Group 1' },
                          { id: '4fbf3c3b1f56a02ac465b1a0', name: 'Group 2' },
                        ],
                        id: 4043629,
                      },
                      {
                        active: true,
                        companyName: 'Company2',
                        createdAt: 1629439311,
                        groups: [],
                        id: 3984002,
                      },
                      {
                        active: true,
                        companyName: 'Company3',
                        createdAt: 1614713641,
                        groups: [],
                        id: 3524191,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'count?': type('number.integer').describe('Total number of subaccounts'),
                  'subAccounts?': type(
                    type({
                      active: type('boolean').describe('Whether the sub-account is active or not'),
                      companyName: type('string').describe('Name of the sub-account company'),
                      createdAt: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Timestamp when the sub-account was created'),
                      groups: type(
                        type({
                          'id?': type('string').describe('Group identifier'),
                          'name?': type('string').describe('Name of the group'),
                        }),
                      )
                        .array()
                        .describe('Group details'),
                      id: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('id of the sub-account'),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'Sub-accounts list',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get the list of all the sub-accounts of the master account.',
      tags: ['Master account'],
    }),
    validator(
      'query',
      type({
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        limit: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount',
    describeRoute({
      description: 'This endpoint will create a new sub-account under a master account',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 4109344 } } },
              schema: resolver(
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('ID of the sub-account created'),
                }),
              ),
            },
          },
          description: 'Created sub-account ID',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 'missing_parameter',
                message: 'Missing companyName attribute in the request',
              },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Bad request',
        },
      },
      summary: 'Create a new sub-account under a master account.',
      tags: ['Master account'],
    }),
    validator(
      'json',
      type({
        companyName: type('string').describe('Set the name of the sub-account company'),
        email: type('string').describe('Email address for the organization'),
        'groupIds?': type('string[]').describe('Set the group(s) for the sub-account'),
        'language?': type("'en' | 'fr' | 'it' | 'es' | 'pt' | 'de'").describe(
          'Set the language of the sub-account',
        ),
        'timezone?': type('string').describe('Set the timezone of the sub-account'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ip/associate',
    describeRoute({
      description: 'This endpoint allows to associate an IP to sub-accounts',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: [] } },
              schema: resolver(type({})),
            },
          },
          description: 'IP has been associated with sub-accounts successfully',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid id', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Bad request',
        },
      },
      summary: 'Associate an IP to sub-accounts',
      tags: ['Master account'],
    }),
    validator(
      'json',
      type({
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be associated with the IP\naddress'),
        ip: type('string').describe('IP address'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/ip/dissociate',
    describeRoute({
      description: 'This endpoint allows to dissociate an IP from sub-accounts',
      responses: {
        '204': {
          content: {},
          description: 'IP has been dissociated from sub-accounts successfully',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid id', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Bad request',
        },
      },
      summary: 'Dissociate an IP to sub-accounts',
      tags: ['Master account'],
    }),
    validator(
      'json',
      type({
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be dissociated from the IP\naddress'),
        ip: type('string').describe('IP address'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/key',
    describeRoute({
      description: 'This endpoint will generate an API v3 key for a sub-account',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { key: 'xkeysib-21881axxxxxcc92e04-mIrexxxx7z', status: 'success' },
                },
              },
              schema: resolver(
                type({
                  key: type('string').describe('API key'),
                  status: type('string').describe('Status of the API operation.'),
                }),
              ),
            },
          },
          description: 'API key',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'id should be a positive number' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Create an API key for a sub-account',
      tags: ['Master account'],
    }),
    validator(
      'json',
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the sub-account organization'),
        name: type('string').describe('Name of the API key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ssoToken',
    describeRoute({
      description:
        'This endpoint generates an sso token to authenticate and access a\nsub-account of the master using the account endpoint\nhttps://account-app.brevo.com/account/login/sub-account/sso/[token], where\n[token] will be replaced by the actual token.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { token: '5cadaxxxxxxxxxxxxxxxxxxxx5a179f85a0' } } },
              schema: resolver(GetSsoTokenSchema),
            },
          },
          description: 'Session token',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid sub-account id.' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: { value: { code: 'permission_denied', message: 'Access forbidden.' } },
              },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Current account is not a master account',
        },
      },
      summary: 'Generate SSO token to access sub-account',
      tags: ['Master account'],
    }),
    validator(
      'json',
      type({
        'email?': type('string').describe('User email of sub-account organization'),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the sub-account organization'),
        'target?': type(
          "'automation' | 'email_campaign' | 'contacts' | 'landing_pages' | 'email_transactional' | 'senders' | 'sms_campaign' | 'sms_transactional'",
        ).describe(
          '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
        ),
        'url?': type('string').describe(
          'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount/:id',
    describeRoute({
      description: 'This endpoint will provide the details for the specified sub-account company',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                companyName: 'API-Sub-26thOct21-4',
                email: 'uday+1@brevo.com',
                groups: [
                  { id: '5f8f8c3b5f56a02d4433b3a7', name: 'Group 1' },
                  { id: '5f8f8c3b5f56a02d4433b3a8', name: 'Group 2' },
                ],
                name: 'Uday Pandit',
                planInfo: {
                  credits: {
                    emails: { quantity: 2000, remaining: 1955 },
                    externalFeeds: { quantity: 1, remaining: 1 },
                    sms: { quantity: 2000, remaining: 1955 },
                    whatsapp: { quantity: 100, remaining: 50 },
                    wpSubscribers: { quantity: 2000, remaining: 1955 },
                  },
                  features: {
                    inbox: { quantity: 20, remaining: 12 },
                    landingPage: { quantity: 25, remaining: 14 },
                    salesUsers: { quantity: 30, remaining: 14 },
                    users: { quantity: 30, remaining: 14 },
                  },
                  planType: 'paid',
                },
              },
              schema: resolver(
                type({
                  'companyName?': type('string').describe('Sub-account company name'),
                  'email?': type('string').describe('Email id of the sub-account organization'),
                  'groups?': type(
                    type({
                      'id?': type('string').describe('Group id'),
                      'name?': type('string').describe('Name of the group'),
                    }),
                  )
                    .array()
                    .describe('List of groups associated with the sub-account'),
                  'name?': type('string').describe('Name of the sub-account user'),
                  'planInfo?': type({
                    'credits?': type({
                      'emails?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of email messaging limits provided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available email messaging limits for use'),
                      }).describe('Email credits remaining on the sub-account'),
                      'externalFeeds?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of externalFeeds messaging limits\nprovided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available externalFeeds messaging limits for use'),
                      }).describe('externalFeeds credits remaining on the sub-account'),
                      'sms?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of SMS messaging limits provided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available SMS messaging limits for use'),
                      }).describe('SMS credits remaining on the sub-account'),
                      'whatsapp?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of whatsapp messaging limits provided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available whatsapp messaging limits for use'),
                      }).describe('Whatsapp credits remaining on the sub-account'),
                      'wpSubscribers?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of Push sending limits provided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available Push sending limits for use'),
                      }).describe('Push credits remaining on the sub-account'),
                    }).describe('Credits quota and remaining credits on the sub-account'),
                    'features?': type({
                      'inbox?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of inbox provided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available inboxes for use'),
                      }).describe('Inbox details / Not applicable on ENTv2'),
                      'landingPage?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of landing pages provided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available landing pages for use'),
                      }).describe('Landing page details / Not applicable on ENTv2'),
                      'salesUsers?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of sales users provided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available sales users for use'),
                      }).describe('Sales and service users to use phone, sales and\nconversations'),
                      'users?': type({
                        'quantity?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Quantity of marketing users provided'),
                        'remaining?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Available marketing users for use'),
                      }).describe('Marketing users to manage the marketing channels'),
                    }).describe('Features available on the sub-account'),
                    'planType?': type('string').describe('type of the plan'),
                  }).describe('Sub-account plan details'),
                }),
              ),
            },
          },
          description: 'Sub-account organization details',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get sub-account details',
      tags: ['Master account'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/subAccount/:id',
    describeRoute({
      responses: {
        '204': { description: 'Returned when sub-account is deleted succesfully' },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 'missing_parameter',
                message: 'Sub-account 2039dfsddf885 is not valid',
              },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 'document_not_found', message: 'Sub-account 2039885 was not found' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'sub-account not found',
        },
      },
      summary: 'Delete a sub-account',
      description:
        'Permanently deletes a sub-account from the corporate master account. Once deleted, all data associated with the sub-account organization is removed and cannot be recovered, so ensure the sub-account is no longer needed before proceeding.',
      tags: ['Master account'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/applications/toggle',
    describeRoute({
      description:
        'API endpoint for the Corporate owner to enable/disable applications on the\nsub-account',
      responses: {
        '204': { content: {}, description: 'Sub-account application(s) enabled/disabled' },
        '400': ErrorModelResponse,
        '403': {
          content: {
            'application/json': {
              examples: {
                response: { value: { code: 'permission_denied', message: 'Access forbidden.' } },
              },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Current account is not a master account',
        },
      },
      summary: 'Enable/disable sub-account application(s)',
      tags: ['Master account'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'analytics?': type('boolean').describe(
          "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
        ),
        'automation?': type('boolean').describe(
          'Set this field to enable or disable Automation on the\nsub-account',
        ),
        'conversations?': type('boolean').describe(
          'Set this field to enable or disable Conversations on the\nsub-account',
        ),
        'crm?': type('boolean').describe(
          'Set this field to enable or disable Sales CRM on the sub-account',
        ),
        'email-campaigns?': type('boolean').describe(
          'Set this field to enable or disable Email Campaigns on the\nsub-account',
        ),
        'facebook-ads?': type('boolean').describe(
          'Set this field to enable or disable Facebook ads on the\nsub-account',
        ),
        'inbox?': type('boolean').describe(
          'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
        ),
        'landing-pages?': type('boolean').describe(
          'Set this field to enable or disable Landing pages on the\nsub-account',
        ),
        'meetings?': type('boolean').describe(
          'Set this field to enable or disable Meetings on the sub-account',
        ),
        'sms-campaigns?': type('boolean').describe(
          'Set this field to enable or disable SMS Marketing on the\nsub-account',
        ),
        'transactional-emails?': type('boolean').describe(
          'Set this field to enable or disable Transactional Email on the\nsub-account',
        ),
        'transactional-sms?': type('boolean').describe(
          'Set this field to enable or disable Transactional SMS on the\nsub-account',
        ),
        'web-push?': type('boolean').describe(
          'Set this field to enable or disable Web Push on the sub-account',
        ),
        'whatsapp?': type('boolean').describe(
          'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
        ),
      }).describe('List of enable/disable applications on the sub-account'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/plan',
    describeRoute({
      description:
        'This endpoint will update the sub-account plan. On the Corporate solution\nnew version v2, you can set an unlimited number of credits in your\nsub-organization. Please pass the value “-1" to set the consumable in\nunlimited mode.',
      responses: {
        '204': { content: {}, description: 'Sub account plan updated' },
        '400': ErrorModelResponse,
        '403': {
          content: {
            'application/json': {
              examples: {
                response: { value: { code: 'permission_denied', message: 'Access forbidden.' } },
              },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Current account is not a master account',
        },
      },
      summary: 'Update sub-account plan',
      tags: ['Master account'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'credits?': type({
          'email?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
            ),
          'externalFeeds?': type('number').describe(
            'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
          ),
          'sms?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only'),
          'whatsapp?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
            ),
          'wpSubscribers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
            ),
        }).describe('Credit details to update'),
        'features?': type({
          'inbox?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of inboxes / Not required on ENTv2'),
          'landingPage?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of landing pages'),
          'salesUsers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of sales and service users | only available in ENT-V2'),
          'users?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of multi-users'),
        }).describe('Features details to update'),
      }).describe('Details of the plan to be changed'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccounts/plan',
    describeRoute({
      description:
        'This endpoint will update multiple sub-accounts plan. On the Corporate\nsolution new version v2, you can set an unlimited number of credits in your\nsub-organization. Please pass the value “-1" to set the consumable in\nunlimited mode.',
      responses: {
        '202': { content: {}, description: 'Request accepted' },
        '400': ErrorModelResponse,
        '403': {
          content: {
            'application/json': {
              examples: {
                response: { value: { code: 'permission_denied', message: 'Access forbidden.' } },
              },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Current account is not a master account',
        },
      },
      summary: 'Update sub-accounts plan',
      tags: ['Master account'],
    }),
    validator(
      'json',
      type({
        'credits?': type({
          'email?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
            ),
          'externalFeeds?': type('number').describe(
            'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
          ),
          'sms?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only'),
          'whatsapp?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
            ),
          'wpSubscribers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
            ),
        }).describe('Credit details to update'),
        'features?': type({
          'landingPage?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of landing pages'),
          'salesUsers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of sales and service users | only available in ENT-V2'),
          'users?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of multi-users'),
        }).describe('Features details to update'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of sub-account ids'),
      }).describe('Details of the plan to be changed'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/user/invitation/send',
    describeRoute({
      description:
        '`This endpoint allows you to invite a member to manage the Admin account\nFeatures and their respective permissions are as below: - `my_plan`:\n  - "all"\n- `api`:\n  - "none"\n- `user_management`:\n  - "all"\n- `app_management` | Not available in ENTv2:\n  - "all"\n- `sub_organization_groups`\n  - "create"\n  - "edit_delete"\n- `create_sub_organizations`\n  - "all"\n- `manage_sub_organizations`\n  - "all"\n- `analytics`\n  - "download_data"\n  - "create_alerts"\n  - "my_looks"\n  - "explore_create"\n- `security`\n  - "all"\n**Note**: - If `all_features_access: false` then only privileges are\nrequired otherwise if `true` then it\'s assumed that all permissions will be\nthere for the invited admin user.',
      operationId: 'inviteAdminUser',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: '659xxxxxxxxxxxxxxxx6ef9c8' } } },
              schema: resolver(type({ 'id?': 'string' })),
            },
          },
          description: 'Invitation ID',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Send invitation to an admin user',
      tags: ['Master account'],
    }),
    validator(
      'json',
      type({
        all_features_access: type('true | false').describe('All access to the features'),
        email: type('string.email').describe('Email address for the organization'),
        'groupIds?': type(type('string').describe('Group Id')).array().describe('Ids of Group'),
        privileges: type(
          type({
            'feature?': type(
              "'my_plan' | 'api' | 'user_management' | 'app_management' | 'sub_organization_groups' | 'create_sub_organizations' | 'manage_sub_organizations' | 'analytics' | 'security'",
            ).describe('Feature name'),
            'permissions?': type(
              "'all' | 'none' | 'create' | 'edit_delete' | 'download_data' | 'create_alerts'",
            )
              .array()
              .describe('Permissions for a given feature'),
          }).describe('Privileges given to the user'),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/invitation/:action/:email',
    describeRoute({
      description:
        'This endpoint will allow the user to:\n- Resend an admin user invitation\n- Cancel an admin user invitation\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: 'Invitation resent successfully' },
              schema: resolver(
                type({ 'message?': type('string').describe('Action success message') }),
              ),
            },
          },
          description: 'Response of the action performed',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invitation not found' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Resend / cancel admin user invitation',
      tags: ['Master account'],
    }),
    validator('param', type({ action: "'resend' | 'cancel'", email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/user/revoke/:email',
    describeRoute({
      description: 'This endpoint allows to revoke/remove an invited member of your Admin\naccount',
      responses: {
        '204': { description: 'User revoked' },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Revoke an admin user',
      tags: ['Master account'],
    }),
    validator('param', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/user/:email/permissions',
    describeRoute({
      description: 'This endpoint will provide the list of admin user permissions',
      operationId: 'getCorporateUserPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email: 'invitedUser@company.com',
                    feature_access: {
                      analytics: ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                      api_keys: ['all'],
                      apps_management: ['all'],
                      create_sub_organizations: ['all'],
                      manage_sub_organizations: ['all'],
                      my_plan: ['all', 'all'],
                      sub_organization_groups: ['create', 'edit_delete'],
                      user_management: ['none'],
                    },
                    groups: [
                      { id: '6543ab3667ffbb00142e4486', name: 'Support' },
                      { id: '174bab366732bbce142e4412', name: 'Technical' },
                    ],
                    status: 'active',
                  },
                },
              },
              schema: resolver(
                type({
                  email: type('string').describe('Email address of the user.'),
                  feature_access: type({
                    'analytics?': type(type('string').describe('Permission details'))
                      .array()
                      .describe('Permission on analytics'),
                    'api_keys?': type(type('string').describe('Permission details'))
                      .array()
                      .describe('Permission on api keys'),
                    'apps_management?': type(type('string').describe('Permission details'))
                      .array()
                      .describe('Permission on apps management'),
                    'create_sub_organizations?': type(type('string').describe('Permission details'))
                      .array()
                      .describe('Permission on create sub-accounts'),
                    'manage_sub_organizations?': type(type('string').describe('Permission details'))
                      .array()
                      .describe('Permission on manage sub-accounts'),
                    'my_plan?': type(type('string').describe('Permission details'))
                      .array()
                      .describe('Permission on my plan'),
                    'sub_organization_groups?': type(type('string').describe('Permission details'))
                      .array()
                      .describe('Permission on groups'),
                    'user_management?': type(type('string').describe('Permission details'))
                      .array()
                      .describe('Permission on user management'),
                  }).describe('Granular feature permissions given to the user.'),
                  groups: type(
                    type({
                      'id?': type('string').describe('group identifier'),
                      'name?': type('string').describe('Group name'),
                    }).describe('Groups details'),
                  ).array(),
                  status: type('string').describe('Status of the invited user.'),
                }).describe('Check admin user permissions'),
              ),
            },
          },
          description: "List of user's permissions",
        },
        '400': ErrorModelResponse,
      },
      summary: 'Check admin user permissions',
      tags: ['Master account'],
    }),
    validator('param', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/:email/permissions',
    describeRoute({
      description:
        'This endpoint will allow you to change the permissions of Admin users of\nyour Admin account',
      responses: {
        '204': { content: {}, description: 'User permissions has been modified' },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid email' },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Change admin user permissions',
      tags: ['Master account'],
    }),
    validator('param', type({ email: 'string' })),
    validator(
      'json',
      type({
        all_features_access: type('true | false').describe('All access to the features'),
        privileges: type(
          type({
            'feature?': type(
              "'user_management' | 'api' | 'my_plan' | 'apps_management' | 'analytics' | 'sub_organization_groups' | 'create_sub_organizations' | 'manage_sub_organizations' | 'security'",
            ).describe('feature name'),
            'permissions?': type(
              "'all' | 'none' | 'create' | 'edit_delete' | 'create_alerts' | 'download_data' | 'my_looks' | 'explore_create'",
            )
              .array()
              .describe('Permission for the feature'),
          }).describe('Permission on features'),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
