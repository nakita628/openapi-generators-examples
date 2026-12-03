import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ id: v.string() }))),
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
      v.object({
        groupName: v.pipe(
          v.string(),
          v.description('The name of the group of sub-accounts'),
          v.metadata({ examples: ['My group'] }),
        ),
        subAccountIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Pass the list of sub-account Ids to be included in the group'),
            v.metadata({ examples: [[234322, 325553, 893432]] }),
          ),
        ),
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
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'json',
      v.object({
        subAccountIds: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('List of sub-account ids'),
          v.metadata({ examples: [[423432, 234323, 87678]] }),
        ),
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
                v.partial(
                  v.object({
                    group: v.partial(
                      v.object({
                        createdAt: v.pipe(v.string(), v.description('Group creation date')),
                        groupName: v.pipe(v.string(), v.description('Name of the group')),
                        id: v.pipe(v.string(), v.description('Group id')),
                      }),
                    ),
                    'sub-accounts': v.array(
                      v.partial(
                        v.object({
                          companyName: v.pipe(
                            v.string(),
                            v.description('Name of the sub-account organzation'),
                          ),
                          createdAt: v.pipe(
                            v.string(),
                            v.description('Creation date of the sub-account organzation'),
                          ),
                          id: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description('Id of the sub-account organzation'),
                          ),
                        }),
                      ),
                    ),
                    users: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.description('Email address of the user')),
                          firstName: v.pipe(v.string(), v.description('First name of the user')),
                          lastName: v.pipe(v.string(), v.description('Last name of the user')),
                        }),
                      ),
                    ),
                  }),
                ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          groupName: v.pipe(
            v.string(),
            v.description('The name of the group of sub-accounts'),
            v.metadata({ examples: ['My group'] }),
          ),
          subAccountIds: v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Pass the list of sub-account Ids to be included in the group'),
            v.metadata({ examples: [[234322, 325553, 893432]] }),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      groupName: v.pipe(
                        v.string(),
                        v.description('The name of the group of sub-accounts'),
                      ),
                      id: v.pipe(v.string(), v.description('Unique id of the group')),
                    }),
                  ),
                ),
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
                v.partial(
                  v.object({
                    users: v.pipe(
                      v.array(
                        v.object({
                          email: v.pipe(
                            v.string(),
                            v.description('Email address of the user.'),
                            v.metadata({ examples: ['master-user@company.com'] }),
                          ),
                          feature_access: v.pipe(
                            v.partial(
                              v.object({
                                analytics: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.string(),
                                      v.metadata({
                                        examples: [
                                          [
                                            'download_data',
                                            'create_alerts',
                                            'my_looks',
                                            'explore_create',
                                          ],
                                        ],
                                      }),
                                    ),
                                  ),
                                  v.description('Analytics dashboard accessibility'),
                                ),
                                api_keys: v.pipe(
                                  v.array(
                                    v.pipe(v.string(), v.metadata({ examples: ['all / none'] })),
                                  ),
                                  v.description('Api keys accessiblity.'),
                                ),
                                apps_management: v.pipe(
                                  v.array(
                                    v.pipe(v.string(), v.metadata({ examples: ['all / none'] })),
                                  ),
                                  v.description(
                                    'Apps management accessiblity | Not available in\nENTv2',
                                  ),
                                ),
                                create_sub_organizations: v.pipe(
                                  v.array(
                                    v.pipe(v.string(), v.metadata({ examples: ['all / none'] })),
                                  ),
                                  v.description(
                                    'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                                  ),
                                ),
                                manage_sub_organizations: v.pipe(
                                  v.array(
                                    v.pipe(v.string(), v.metadata({ examples: ['all / none'] })),
                                  ),
                                  v.description(
                                    'Authorization to manage and access sub-organizations\nin the admin account.',
                                  ),
                                ),
                                my_plan: v.pipe(
                                  v.array(
                                    v.pipe(v.string(), v.metadata({ examples: ['all / none'] })),
                                  ),
                                  v.description('My plan accessiblity.'),
                                ),
                                sub_organization_groups: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.string(),
                                      v.metadata({ examples: [['create', 'edit_delete']] }),
                                    ),
                                  ),
                                  v.description(
                                    'Group creation, modification or deletion\naccessibility',
                                  ),
                                ),
                                user_management: v.pipe(
                                  v.array(
                                    v.pipe(v.string(), v.metadata({ examples: ['all / none'] })),
                                  ),
                                  v.description('User management accessiblity.'),
                                ),
                              }),
                            ),
                            v.description(
                              'Feature accessiblity given to the user. (Required only\nif status is active)',
                            ),
                          ),
                          groups: v.pipe(
                            v.partial(
                              v.object({
                                id: v.pipe(
                                  v.string(),
                                  v.description('group id'),
                                  v.metadata({ examples: ['a5c4f22c08d9ed37ef1ca342'] }),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('group name'),
                                  v.metadata({ examples: ['My group'] }),
                                ),
                              }),
                            ),
                            v.description('Admin user groups list'),
                          ),
                          is_owner: v.pipe(
                            v.string(),
                            v.description('Flag for indicating is user owner of the organization.'),
                            v.metadata({ examples: [false] }),
                          ),
                          status: v.pipe(
                            v.string(),
                            v.description('Status of the invited user.'),
                            v.metadata({ examples: ['active'] }),
                          ),
                        }),
                      ),
                      v.description('Get invited users list'),
                    ),
                  }),
                ),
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
      v.partial(
        v.object({
          type: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.array(
                  v.partial(
                    v.object({ domain: v.string(), ip: v.string(), transactional: v.boolean() }),
                  ),
                ),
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
                v.partial(
                  v.object({
                    billingInfo: v.pipe(
                      v.partial(
                        v.object({
                          address: v.pipe(
                            v.partial(
                              v.object({
                                countryCode: v.pipe(v.string(), v.description('Country code')),
                                locality: v.pipe(v.string(), v.description('Locality')),
                                postalCode: v.pipe(v.string(), v.description('Postal code')),
                                stateCode: v.pipe(v.string(), v.description('State code')),
                                streetAddress: v.pipe(v.string(), v.description('Street address')),
                              }),
                            ),
                            v.description('Billing address of master account'),
                          ),
                          companyName: v.pipe(
                            v.string(),
                            v.description('Company name of master account'),
                          ),
                          email: v.pipe(
                            v.string(),
                            v.description('Billing email id of master account'),
                          ),
                          name: v.pipe(
                            v.partial(
                              v.object({
                                familyName: v.pipe(
                                  v.string(),
                                  v.description('Last name for billing'),
                                ),
                                givenName: v.pipe(
                                  v.string(),
                                  v.description('First name for billing'),
                                ),
                              }),
                            ),
                            v.description('Billing name of master account holder'),
                          ),
                        }),
                      ),
                      v.description('Billing details of the master account organization'),
                    ),
                    companyName: v.pipe(
                      v.string(),
                      v.description('Company name of master account organization'),
                    ),
                    currencyCode: v.pipe(
                      v.string(),
                      v.description('Currency code of the master account organization'),
                    ),
                    email: v.pipe(v.string(), v.description('Email id of master account')),
                    id: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Unique identifier of the master account organization'),
                    ),
                    planInfo: v.pipe(
                      v.partial(
                        v.object({
                          currencyCode: v.pipe(v.string(), v.description('Plan currency')),
                          features: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  name: v.pipe(v.string(), v.description('Name of the feature')),
                                  quantity: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.description('Quantity provided in the plan'),
                                  ),
                                  quantityWithOverages: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.description(
                                      'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                                    ),
                                  ),
                                  remaining: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.description('Quantity remaining in the plan'),
                                  ),
                                  unitValue: v.pipe(
                                    v.string(),
                                    v.description('Unit value of the feature'),
                                  ),
                                  used: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.description('Quantity consumed by master'),
                                  ),
                                  usedOverages: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.description(
                                      'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description('List of provided features in the plan'),
                          ),
                          nextBillingAt: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description('Timestamp of next billing date'),
                          ),
                          planPeriod: v.pipe(
                            v.picklist(['month', 'year']),
                            v.description('Plan period type'),
                          ),
                          price: v.pipe(v.number(), v.description('Plan amount')),
                          subAccounts: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of sub-accounts'),
                          ),
                        }),
                      ),
                      v.description('Plan details'),
                    ),
                    timezone: v.pipe(
                      v.string(),
                      v.description('Timezone of the master account organization'),
                    ),
                  }),
                ),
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
    validator(
      'json',
      v.object({
        email: v.pipe(
          v.string(),
          v.description('User email of admin account'),
          v.metadata({ examples: ['vipin+ent-user@brevo.com'] }),
        ),
      }),
    ),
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
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of subaccounts'),
                    ),
                    subAccounts: v.array(
                      v.object({
                        active: v.pipe(
                          v.boolean(),
                          v.description('Whether the sub-account is active or not'),
                        ),
                        companyName: v.pipe(
                          v.string(),
                          v.description('Name of the sub-account company'),
                        ),
                        createdAt: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Timestamp when the sub-account was created'),
                        ),
                        groups: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                id: v.pipe(v.string(), v.description('Group identifier')),
                                name: v.pipe(v.string(), v.description('Name of the group')),
                              }),
                            ),
                          ),
                          v.description('Group details'),
                        ),
                        id: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('id of the sub-account'),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.object({
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the sub-account created'),
                    v.metadata({ examples: [5] }),
                  ),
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
      v.pipe(
        v.object({
          companyName: v.pipe(v.string(), v.description('Set the name of the sub-account company')),
          email: v.pipe(v.string(), v.description('Email address for the organization')),
          groupIds: v.optional(
            v.pipe(v.array(v.string()), v.description('Set the group(s) for the sub-account')),
          ),
          language: v.optional(
            v.pipe(
              v.picklist(['en', 'fr', 'it', 'es', 'pt', 'de']),
              v.description('Set the language of the sub-account'),
            ),
          ),
          timezone: v.optional(
            v.pipe(v.string(), v.description('Set the timezone of the sub-account')),
          ),
        }),
        v.metadata({
          examples: [
            {
              companyName: 'Test Sub-account',
              email: 'test-sub@example.com',
              groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
              language: 'fr',
              timezone: 'Europe/Paris',
            },
          ],
        }),
      ),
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
              schema: resolver(v.object({})),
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
      v.object({
        ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Pass the list of sub-account Ids to be associated with the IP\naddress'),
          v.metadata({ examples: [[234322, 325553, 893432]] }),
        ),
        ip: v.pipe(
          v.string(),
          v.description('IP address'),
          v.metadata({ examples: ['103.11.32.88'] }),
        ),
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
      v.object({
        ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Pass the list of sub-account Ids to be dissociated from the IP\naddress'),
          v.metadata({ examples: [[234322, 325553, 893432]] }),
        ),
        ip: v.pipe(
          v.string(),
          v.description('IP address'),
          v.metadata({ examples: ['103.11.32.88'] }),
        ),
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
                v.object({
                  key: v.pipe(
                    v.string(),
                    v.description('API key'),
                    v.metadata({ examples: ['xkeysib-21881axxxxxcc92e04-mIrexxxx7z'] }),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description('Status of the API operation.'),
                    v.metadata({ examples: ['success'] }),
                  ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the sub-account organization'),
          v.metadata({ examples: [3232323] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the API key'),
          v.metadata({ examples: ['My Api Key'] }),
        ),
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
      v.object({
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('User email of sub-account organization'),
            v.metadata({ examples: ['vipin+subaccount@brevo.com'] }),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the sub-account organization'),
          v.metadata({ examples: [3232323] }),
        ),
        target: v.optional(
          v.pipe(
            v.picklist([
              'automation',
              'email_campaign',
              'contacts',
              'landing_pages',
              'email_transactional',
              'senders',
              'sms_campaign',
              'sms_transactional',
            ]),
            v.description(
              '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
            ),
            v.metadata({ examples: ['contacts'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
            ),
            v.metadata({ examples: ['https://app.brevo.com/senders/domain/list'] }),
          ),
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
                v.partial(
                  v.object({
                    companyName: v.pipe(v.string(), v.description('Sub-account company name')),
                    email: v.pipe(
                      v.string(),
                      v.description('Email id of the sub-account organization'),
                    ),
                    groups: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('Group id')),
                            name: v.pipe(v.string(), v.description('Name of the group')),
                          }),
                        ),
                      ),
                      v.description('List of groups associated with the sub-account'),
                    ),
                    name: v.pipe(v.string(), v.description('Name of the sub-account user')),
                    planInfo: v.pipe(
                      v.partial(
                        v.object({
                          credits: v.pipe(
                            v.partial(
                              v.object({
                                emails: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description(
                                          'Quantity of email messaging limits provided',
                                        ),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Available email messaging limits for use'),
                                      ),
                                    }),
                                  ),
                                  v.description('Email credits remaining on the sub-account'),
                                ),
                                externalFeeds: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description(
                                          'Quantity of externalFeeds messaging limits\nprovided',
                                        ),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description(
                                          'Available externalFeeds messaging limits for use',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'externalFeeds credits remaining on the sub-account',
                                  ),
                                ),
                                sms: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Quantity of SMS messaging limits provided'),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Available SMS messaging limits for use'),
                                      ),
                                    }),
                                  ),
                                  v.description('SMS credits remaining on the sub-account'),
                                ),
                                whatsapp: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description(
                                          'Quantity of whatsapp messaging limits provided',
                                        ),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description(
                                          'Available whatsapp messaging limits for use',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Whatsapp credits remaining on the sub-account'),
                                ),
                                wpSubscribers: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Quantity of Push sending limits provided'),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Available Push sending limits for use'),
                                      ),
                                    }),
                                  ),
                                  v.description('Push credits remaining on the sub-account'),
                                ),
                              }),
                            ),
                            v.description('Credits quota and remaining credits on the sub-account'),
                          ),
                          features: v.pipe(
                            v.partial(
                              v.object({
                                inbox: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Quantity of inbox provided'),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Available inboxes for use'),
                                      ),
                                    }),
                                  ),
                                  v.description('Inbox details / Not applicable on ENTv2'),
                                ),
                                landingPage: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Quantity of landing pages provided'),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Available landing pages for use'),
                                      ),
                                    }),
                                  ),
                                  v.description('Landing page details / Not applicable on ENTv2'),
                                ),
                                salesUsers: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Quantity of sales users provided'),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Available sales users for use'),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Sales and service users to use phone, sales and\nconversations',
                                  ),
                                ),
                                users: v.pipe(
                                  v.partial(
                                    v.object({
                                      quantity: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Quantity of marketing users provided'),
                                      ),
                                      remaining: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description('Available marketing users for use'),
                                      ),
                                    }),
                                  ),
                                  v.description('Marketing users to manage the marketing channels'),
                                ),
                              }),
                            ),
                            v.description('Features available on the sub-account'),
                          ),
                          planType: v.pipe(v.string(), v.description('type of the plan')),
                        }),
                      ),
                      v.description('Sub-account plan details'),
                    ),
                  }),
                ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            analytics: v.pipe(
              v.boolean(),
              v.description(
                "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
              ),
            ),
            automation: v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Automation on the\nsub-account'),
            ),
            conversations: v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Conversations on the\nsub-account',
              ),
            ),
            crm: v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Sales CRM on the sub-account'),
            ),
            'email-campaigns': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Email Campaigns on the\nsub-account',
              ),
            ),
            'facebook-ads': v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Facebook ads on the\nsub-account'),
            ),
            inbox: v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
              ),
            ),
            'landing-pages': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Landing pages on the\nsub-account',
              ),
            ),
            meetings: v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Meetings on the sub-account'),
            ),
            'sms-campaigns': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable SMS Marketing on the\nsub-account',
              ),
            ),
            'transactional-emails': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Transactional Email on the\nsub-account',
              ),
            ),
            'transactional-sms': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Transactional SMS on the\nsub-account',
              ),
            ),
            'web-push': v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Web Push on the sub-account'),
            ),
            whatsapp: v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
              ),
            ),
          }),
        ),
        v.description('List of enable/disable applications on the sub-account'),
        v.metadata({
          examples: [
            {
              'landing-pages': true,
              meetings: true,
              'sms-campaigns': false,
              'web-push': false,
              whatsapp: true,
            },
          ],
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            credits: v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                    ),
                  ),
                  externalFeeds: v.pipe(
                    v.number(),
                    v.description(
                      'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                    ),
                  ),
                  sms: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                    ),
                  ),
                  whatsapp: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                    ),
                  ),
                  wpSubscribers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                    ),
                  ),
                }),
              ),
              v.description('Credit details to update'),
            ),
            features: v.pipe(
              v.partial(
                v.object({
                  inbox: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of inboxes / Not required on ENTv2'),
                  ),
                  landingPage: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of landing pages'),
                  ),
                  salesUsers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of sales and service users | only available in ENT-V2'),
                  ),
                  users: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of multi-users'),
                  ),
                }),
              ),
              v.description('Features details to update'),
            ),
          }),
        ),
        v.description('Details of the plan to be changed'),
        v.metadata({
          examples: [
            {
              credits: {
                email: 5000,
                externalFeeds: 1,
                sms: 2000,
                whatsapp: 100,
                wpSubscribers: -1,
              },
              features: { inbox: 10, landingPage: 20, salesUsers: 6, users: 15 },
            },
          ],
        }),
      ),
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
      v.pipe(
        v.partial(
          v.object({
            credits: v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                    ),
                  ),
                  externalFeeds: v.pipe(
                    v.number(),
                    v.description(
                      'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                    ),
                  ),
                  sms: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                    ),
                  ),
                  whatsapp: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                    ),
                  ),
                  wpSubscribers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                    ),
                  ),
                }),
              ),
              v.description('Credit details to update'),
            ),
            features: v.pipe(
              v.partial(
                v.object({
                  landingPage: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of landing pages'),
                  ),
                  salesUsers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of sales and service users | only available in ENT-V2'),
                  ),
                  users: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of multi-users'),
                  ),
                }),
              ),
              v.description('Features details to update'),
            ),
            subAccountIds: v.pipe(
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
              v.description('List of sub-account ids'),
            ),
          }),
        ),
        v.description('Details of the plan to be changed'),
        v.metadata({
          examples: [
            {
              credits: {
                email: 5000,
                externalFeeds: 1,
                sms: 2000,
                whatsapp: 100,
                wpSubscribers: -1,
              },
              features: { landingPage: 20, salesUsers: 6, users: 15 },
              subAccountIds: [4534345, 987893, 876785],
            },
          ],
        }),
      ),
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
              schema: resolver(v.partial(v.object({ id: v.string() }))),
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
      v.object({
        all_features_access: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('All access to the features'),
          v.metadata({ examples: [true] }),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address for the organization'),
          v.metadata({ examples: ['inviteuser@example.com'] }),
        ),
        groupIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.description('Group Id'))),
            v.description('Ids of Group'),
            v.metadata({
              examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
            }),
          ),
        ),
        privileges: v.array(
          v.pipe(
            v.partial(
              v.object({
                feature: v.pipe(
                  v.picklist([
                    'my_plan',
                    'api',
                    'user_management',
                    'app_management',
                    'sub_organization_groups',
                    'create_sub_organizations',
                    'manage_sub_organizations',
                    'analytics',
                    'security',
                  ]),
                  v.description('Feature name'),
                  v.metadata({ examples: ['user_management'] }),
                ),
                permissions: v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'all',
                        'none',
                        'create',
                        'edit_delete',
                        'download_data',
                        'create_alerts',
                      ]),
                      v.metadata({
                        examples: [
                          "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                        ],
                      }),
                    ),
                  ),
                  v.description('Permissions for a given feature'),
                ),
              }),
            ),
            v.description('Privileges given to the user'),
            v.metadata({
              examples: [
                [
                  { feature: 'my_plan', permissions: ['all'] },
                  { feature: 'api', permissions: ['none'] },
                  { feature: 'user_management', permissions: ['all'] },
                  { feature: 'app_management', permissions: ['all'] },
                  { feature: 'sub_organization_groups', permissions: ['create', 'edit_delete'] },
                  { feature: 'create_sub_organizations', permissions: ['all'] },
                  { feature: 'manage_sub_organizations', permissions: ['all'] },
                  {
                    feature: 'analytics',
                    permissions: ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                  },
                  { feature: 'security', permissions: ['all'] },
                ],
              ],
            }),
          ),
        ),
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
                v.partial(
                  v.object({
                    message: v.pipe(v.string(), v.description('Action success message')),
                  }),
                ),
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
    validator('param', v.object({ action: v.picklist(['resend', 'cancel']), email: v.string() })),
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
    validator('param', v.object({ email: v.string() })),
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
                v.pipe(
                  v.object({
                    email: v.pipe(
                      v.string(),
                      v.description('Email address of the user.'),
                      v.metadata({ examples: ['invitedUser@company.com'] }),
                    ),
                    feature_access: v.pipe(
                      v.partial(
                        v.object({
                          analytics: v.pipe(
                            v.array(
                              v.pipe(
                                v.string(),
                                v.description('Permission details'),
                                v.metadata({
                                  examples: [
                                    [
                                      'create_alerts',
                                      'download_data',
                                      'my_looks',
                                      'explore_create',
                                    ],
                                  ],
                                }),
                              ),
                            ),
                            v.description('Permission on analytics'),
                          ),
                          api_keys: v.pipe(
                            v.array(
                              v.pipe(
                                v.string(),
                                v.description('Permission details'),
                                v.metadata({ examples: ['all'] }),
                              ),
                            ),
                            v.description('Permission on api keys'),
                          ),
                          apps_management: v.pipe(
                            v.array(
                              v.pipe(
                                v.string(),
                                v.description('Permission details'),
                                v.metadata({ examples: ['all'] }),
                              ),
                            ),
                            v.description('Permission on apps management'),
                          ),
                          create_sub_organizations: v.pipe(
                            v.array(
                              v.pipe(
                                v.string(),
                                v.description('Permission details'),
                                v.metadata({ examples: ['all'] }),
                              ),
                            ),
                            v.description('Permission on create sub-accounts'),
                          ),
                          manage_sub_organizations: v.pipe(
                            v.array(
                              v.pipe(
                                v.string(),
                                v.description('Permission details'),
                                v.metadata({ examples: ['all'] }),
                              ),
                            ),
                            v.description('Permission on manage sub-accounts'),
                          ),
                          my_plan: v.pipe(
                            v.array(
                              v.pipe(
                                v.string(),
                                v.description('Permission details'),
                                v.metadata({ examples: ['all'] }),
                              ),
                            ),
                            v.description('Permission on my plan'),
                          ),
                          sub_organization_groups: v.pipe(
                            v.array(
                              v.pipe(
                                v.string(),
                                v.description('Permission details'),
                                v.metadata({ examples: [['create', 'edit_delete']] }),
                              ),
                            ),
                            v.description('Permission on groups'),
                          ),
                          user_management: v.pipe(
                            v.array(
                              v.pipe(
                                v.string(),
                                v.description('Permission details'),
                                v.metadata({ examples: ['none'] }),
                              ),
                            ),
                            v.description('Permission on user management'),
                          ),
                        }),
                      ),
                      v.description('Granular feature permissions given to the user.'),
                    ),
                    groups: v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('group identifier'),
                              v.metadata({ examples: ['6cbcxxxxxxxxxxxxxxxx457a'] }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Group name'),
                              v.metadata({ examples: ['Staff'] }),
                            ),
                          }),
                        ),
                        v.description('Groups details'),
                      ),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description('Status of the invited user.'),
                      v.metadata({ examples: ['active / pending'] }),
                    ),
                  }),
                  v.description('Check admin user permissions'),
                ),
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
    validator('param', v.object({ email: v.string() })),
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
    validator('param', v.object({ email: v.string() })),
    validator(
      'json',
      v.object({
        all_features_access: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('All access to the features'),
          v.metadata({ examples: [true] }),
        ),
        privileges: v.array(
          v.pipe(
            v.partial(
              v.object({
                feature: v.pipe(
                  v.picklist([
                    'user_management',
                    'api',
                    'my_plan',
                    'apps_management',
                    'analytics',
                    'sub_organization_groups',
                    'create_sub_organizations',
                    'manage_sub_organizations',
                    'security',
                  ]),
                  v.description('feature name'),
                  v.metadata({ examples: ['user_management'] }),
                ),
                permissions: v.pipe(
                  v.array(
                    v.picklist([
                      'all',
                      'none',
                      'create',
                      'edit_delete',
                      'create_alerts',
                      'download_data',
                      'my_looks',
                      'explore_create',
                    ]),
                  ),
                  v.description('Permission for the feature'),
                  v.metadata({ examples: [['all']] }),
                ),
              }),
            ),
            v.description('Permission on features'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
