import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.object({ id: z.string().exactOptional() })),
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
      z.object({
        groupName: z
          .string()
          .meta({ description: 'The name of the group of sub-accounts', examples: ['My group'] }),
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be included in the group',
            examples: [[234322, 325553, 893432]],
          })
          .exactOptional(),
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
    validator('param', z.object({ groupId: z.string() })),
    validator(
      'json',
      z.object({
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'List of sub-account ids', examples: [[423432, 234323, 87678]] }),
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
                z.object({
                  group: z
                    .object({
                      createdAt: z
                        .string()
                        .meta({ description: 'Group creation date' })
                        .exactOptional(),
                      groupName: z
                        .string()
                        .meta({ description: 'Name of the group' })
                        .exactOptional(),
                      id: z.string().meta({ description: 'Group id' }).exactOptional(),
                    })
                    .exactOptional(),
                  'sub-accounts': z
                    .array(
                      z.object({
                        companyName: z
                          .string()
                          .meta({ description: 'Name of the sub-account organzation' })
                          .exactOptional(),
                        createdAt: z
                          .string()
                          .meta({ description: 'Creation date of the sub-account organzation' })
                          .exactOptional(),
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Id of the sub-account organzation' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  users: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ description: 'Email address of the user' })
                          .exactOptional(),
                        firstName: z
                          .string()
                          .meta({ description: 'First name of the user' })
                          .exactOptional(),
                        lastName: z
                          .string()
                          .meta({ description: 'Last name of the user' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        groupName: z
          .string()
          .meta({ description: 'The name of the group of sub-accounts', examples: ['My group'] })
          .exactOptional(),
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be included in the group',
            examples: [[234322, 325553, 893432]],
          })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
                z.array(
                  z.object({
                    groupName: z
                      .string()
                      .meta({ description: 'The name of the group of sub-accounts' })
                      .exactOptional(),
                    id: z.string().meta({ description: 'Unique id of the group' }).exactOptional(),
                  }),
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
                z.object({
                  users: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({
                            description: 'Email address of the user.',
                            examples: ['master-user@company.com'],
                          }),
                        feature_access: z
                          .object({
                            analytics: z
                              .array(
                                z
                                  .string()
                                  .meta({
                                    examples: [
                                      [
                                        'download_data',
                                        'create_alerts',
                                        'my_looks',
                                        'explore_create',
                                      ],
                                    ],
                                  }),
                              )
                              .meta({ description: 'Analytics dashboard accessibility' })
                              .exactOptional(),
                            api_keys: z
                              .array(z.string().meta({ examples: ['all / none'] }))
                              .meta({ description: 'Api keys accessiblity.' })
                              .exactOptional(),
                            apps_management: z
                              .array(z.string().meta({ examples: ['all / none'] }))
                              .meta({
                                description:
                                  'Apps management accessiblity | Not available in\nENTv2',
                              })
                              .exactOptional(),
                            create_sub_organizations: z
                              .array(z.string().meta({ examples: ['all / none'] }))
                              .meta({
                                description:
                                  'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                              })
                              .exactOptional(),
                            manage_sub_organizations: z
                              .array(z.string().meta({ examples: ['all / none'] }))
                              .meta({
                                description:
                                  'Authorization to manage and access sub-organizations\nin the admin account.',
                              })
                              .exactOptional(),
                            my_plan: z
                              .array(z.string().meta({ examples: ['all / none'] }))
                              .meta({ description: 'My plan accessiblity.' })
                              .exactOptional(),
                            sub_organization_groups: z
                              .array(z.string().meta({ examples: [['create', 'edit_delete']] }))
                              .meta({
                                description:
                                  'Group creation, modification or deletion\naccessibility',
                              })
                              .exactOptional(),
                            user_management: z
                              .array(z.string().meta({ examples: ['all / none'] }))
                              .meta({ description: 'User management accessiblity.' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Feature accessiblity given to the user. (Required only\nif status is active)',
                          }),
                        groups: z
                          .object({
                            id: z
                              .string()
                              .meta({
                                description: 'group id',
                                examples: ['a5c4f22c08d9ed37ef1ca342'],
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'group name', examples: ['My group'] })
                              .exactOptional(),
                          })
                          .meta({ description: 'Admin user groups list' }),
                        is_owner: z
                          .string()
                          .meta({
                            description: 'Flag for indicating is user owner of the organization.',
                            examples: [false],
                          }),
                        status: z
                          .string()
                          .meta({
                            description: 'Status of the invited user.',
                            examples: ['active'],
                          }),
                      }),
                    )
                    .meta({ description: 'Get invited users list' })
                    .exactOptional(),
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
      z.object({
        type: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
                z.array(
                  z.object({
                    domain: z.string().exactOptional(),
                    ip: z.string().exactOptional(),
                    transactional: z.boolean().exactOptional(),
                  }),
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
                z.object({
                  billingInfo: z
                    .object({
                      address: z
                        .object({
                          countryCode: z
                            .string()
                            .meta({ description: 'Country code' })
                            .exactOptional(),
                          locality: z.string().meta({ description: 'Locality' }).exactOptional(),
                          postalCode: z
                            .string()
                            .meta({ description: 'Postal code' })
                            .exactOptional(),
                          stateCode: z.string().meta({ description: 'State code' }).exactOptional(),
                          streetAddress: z
                            .string()
                            .meta({ description: 'Street address' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Billing address of master account' })
                        .exactOptional(),
                      companyName: z
                        .string()
                        .meta({ description: 'Company name of master account' })
                        .exactOptional(),
                      email: z
                        .string()
                        .meta({ description: 'Billing email id of master account' })
                        .exactOptional(),
                      name: z
                        .object({
                          familyName: z
                            .string()
                            .meta({ description: 'Last name for billing' })
                            .exactOptional(),
                          givenName: z
                            .string()
                            .meta({ description: 'First name for billing' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Billing name of master account holder' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Billing details of the master account organization' })
                    .exactOptional(),
                  companyName: z
                    .string()
                    .meta({ description: 'Company name of master account organization' })
                    .exactOptional(),
                  currencyCode: z
                    .string()
                    .meta({ description: 'Currency code of the master account organization' })
                    .exactOptional(),
                  email: z
                    .string()
                    .meta({ description: 'Email id of master account' })
                    .exactOptional(),
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Unique identifier of the master account organization' })
                    .exactOptional(),
                  planInfo: z
                    .object({
                      currencyCode: z
                        .string()
                        .meta({ description: 'Plan currency' })
                        .exactOptional(),
                      features: z
                        .array(
                          z.object({
                            name: z
                              .string()
                              .meta({ description: 'Name of the feature' })
                              .exactOptional(),
                            quantity: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({ description: 'Quantity provided in the plan' })
                              .exactOptional(),
                            quantityWithOverages: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                              })
                              .exactOptional(),
                            remaining: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({ description: 'Quantity remaining in the plan' })
                              .exactOptional(),
                            unitValue: z
                              .string()
                              .meta({ description: 'Unit value of the feature' })
                              .exactOptional(),
                            used: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({ description: 'Quantity consumed by master' })
                              .exactOptional(),
                            usedOverages: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'List of provided features in the plan' })
                        .exactOptional(),
                      nextBillingAt: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ description: 'Timestamp of next billing date' })
                        .exactOptional(),
                      planPeriod: z
                        .enum(['month', 'year'])
                        .meta({ description: 'Plan period type' })
                        .exactOptional(),
                      price: z.number().meta({ description: 'Plan amount' }).exactOptional(),
                      subAccounts: z
                        .int()
                        .meta({ description: 'Number of sub-accounts' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Plan details' })
                    .exactOptional(),
                  timezone: z
                    .string()
                    .meta({ description: 'Timezone of the master account organization' })
                    .exactOptional(),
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
    validator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: 'User email of admin account',
            examples: ['vipin+ent-user@brevo.com'],
          }),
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
                z.object({
                  count: z
                    .int()
                    .meta({ description: 'Total number of subaccounts' })
                    .exactOptional(),
                  subAccounts: z
                    .array(
                      z.object({
                        active: z
                          .boolean()
                          .meta({ description: 'Whether the sub-account is active or not' }),
                        companyName: z
                          .string()
                          .meta({ description: 'Name of the sub-account company' }),
                        createdAt: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Timestamp when the sub-account was created' }),
                        groups: z
                          .array(
                            z.object({
                              id: z
                                .string()
                                .meta({ description: 'Group identifier' })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ description: 'Name of the group' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Group details' }),
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'id of the sub-account' }),
                      }),
                    )
                    .exactOptional(),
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
      z.object({
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'ID of the sub-account created', examples: [5] }),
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
      z
        .object({
          companyName: z.string().meta({ description: 'Set the name of the sub-account company' }),
          email: z.string().meta({ description: 'Email address for the organization' }),
          groupIds: z
            .array(z.string())
            .meta({ description: 'Set the group(s) for the sub-account' })
            .exactOptional(),
          language: z
            .enum(['en', 'fr', 'it', 'es', 'pt', 'de'])
            .meta({ description: 'Set the language of the sub-account' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: 'Set the timezone of the sub-account' })
            .exactOptional(),
        })
        .meta({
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
              schema: resolver(z.object({})),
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
      z.object({
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
            examples: [[234322, 325553, 893432]],
          }),
        ip: z.string().meta({ description: 'IP address', examples: ['103.11.32.88'] }),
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
      z.object({
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
            examples: [[234322, 325553, 893432]],
          }),
        ip: z.string().meta({ description: 'IP address', examples: ['103.11.32.88'] }),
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
                z.object({
                  key: z
                    .string()
                    .meta({
                      description: 'API key',
                      examples: ['xkeysib-21881axxxxxcc92e04-mIrexxxx7z'],
                    }),
                  status: z
                    .string()
                    .meta({ description: 'Status of the API operation.', examples: ['success'] }),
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the sub-account organization', examples: [3232323] }),
        name: z.string().meta({ description: 'Name of the API key', examples: ['My Api Key'] }),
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
      z.object({
        email: z
          .string()
          .meta({
            description: 'User email of sub-account organization',
            examples: ['vipin+subaccount@brevo.com'],
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the sub-account organization', examples: [3232323] }),
        target: z
          .enum([
            'automation',
            'email_campaign',
            'contacts',
            'landing_pages',
            'email_transactional',
            'senders',
            'sms_campaign',
            'sms_transactional',
          ])
          .meta({
            description:
              '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
            examples: ['contacts'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
            examples: ['https://app.brevo.com/senders/domain/list'],
          })
          .exactOptional(),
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
                z.object({
                  companyName: z
                    .string()
                    .meta({ description: 'Sub-account company name' })
                    .exactOptional(),
                  email: z
                    .string()
                    .meta({ description: 'Email id of the sub-account organization' })
                    .exactOptional(),
                  groups: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Group id' }).exactOptional(),
                        name: z.string().meta({ description: 'Name of the group' }).exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of groups associated with the sub-account' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the sub-account user' })
                    .exactOptional(),
                  planInfo: z
                    .object({
                      credits: z
                        .object({
                          emails: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({
                                  description: 'Quantity of email messaging limits provided',
                                })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Available email messaging limits for use' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Email credits remaining on the sub-account' })
                            .exactOptional(),
                          externalFeeds: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({
                                  description:
                                    'Quantity of externalFeeds messaging limits\nprovided',
                                })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({
                                  description: 'Available externalFeeds messaging limits for use',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'externalFeeds credits remaining on the sub-account',
                            })
                            .exactOptional(),
                          sms: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Quantity of SMS messaging limits provided' })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Available SMS messaging limits for use' })
                                .exactOptional(),
                            })
                            .meta({ description: 'SMS credits remaining on the sub-account' })
                            .exactOptional(),
                          whatsapp: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({
                                  description: 'Quantity of whatsapp messaging limits provided',
                                })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({
                                  description: 'Available whatsapp messaging limits for use',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Whatsapp credits remaining on the sub-account' })
                            .exactOptional(),
                          wpSubscribers: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Quantity of Push sending limits provided' })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Available Push sending limits for use' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Push credits remaining on the sub-account' })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Credits quota and remaining credits on the sub-account',
                        })
                        .exactOptional(),
                      features: z
                        .object({
                          inbox: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Quantity of inbox provided' })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Available inboxes for use' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Inbox details / Not applicable on ENTv2' })
                            .exactOptional(),
                          landingPage: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Quantity of landing pages provided' })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Available landing pages for use' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Landing page details / Not applicable on ENTv2' })
                            .exactOptional(),
                          salesUsers: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Quantity of sales users provided' })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Available sales users for use' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Sales and service users to use phone, sales and\nconversations',
                            })
                            .exactOptional(),
                          users: z
                            .object({
                              quantity: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Quantity of marketing users provided' })
                                .exactOptional(),
                              remaining: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64())
                                .meta({ description: 'Available marketing users for use' })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'Marketing users to manage the marketing channels',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Features available on the sub-account' })
                        .exactOptional(),
                      planType: z
                        .string()
                        .meta({ description: 'type of the plan' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Sub-account plan details' })
                    .exactOptional(),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'json',
      z
        .object({
          analytics: z
            .boolean()
            .meta({
              description:
                "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
            })
            .exactOptional(),
          automation: z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Automation on the\nsub-account',
            })
            .exactOptional(),
          conversations: z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Conversations on the\nsub-account',
            })
            .exactOptional(),
          crm: z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Sales CRM on the sub-account',
            })
            .exactOptional(),
          'email-campaigns': z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Email Campaigns on the\nsub-account',
            })
            .exactOptional(),
          'facebook-ads': z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
            })
            .exactOptional(),
          inbox: z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
            })
            .exactOptional(),
          'landing-pages': z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Landing pages on the\nsub-account',
            })
            .exactOptional(),
          meetings: z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Meetings on the sub-account',
            })
            .exactOptional(),
          'sms-campaigns': z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable SMS Marketing on the\nsub-account',
            })
            .exactOptional(),
          'transactional-emails': z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Transactional Email on the\nsub-account',
            })
            .exactOptional(),
          'transactional-sms': z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Transactional SMS on the\nsub-account',
            })
            .exactOptional(),
          'web-push': z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Web Push on the sub-account',
            })
            .exactOptional(),
          whatsapp: z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
            })
            .exactOptional(),
        })
        .meta({
          description: 'List of enable/disable applications on the sub-account',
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'json',
      z
        .object({
          credits: z
            .object({
              email: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                })
                .exactOptional(),
              externalFeeds: z
                .number()
                .meta({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                })
                .exactOptional(),
              sms: z
                .float32()
                .meta({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                })
                .exactOptional(),
              whatsapp: z
                .float32()
                .meta({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                })
                .exactOptional(),
              wpSubscribers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                })
                .exactOptional(),
            })
            .meta({ description: 'Credit details to update' })
            .exactOptional(),
          features: z
            .object({
              inbox: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of inboxes / Not required on ENTv2' })
                .exactOptional(),
              landingPage: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of landing pages' })
                .exactOptional(),
              salesUsers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Number of sales and service users | only available in ENT-V2',
                })
                .exactOptional(),
              users: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of multi-users' })
                .exactOptional(),
            })
            .meta({ description: 'Features details to update' })
            .exactOptional(),
        })
        .meta({
          description: 'Details of the plan to be changed',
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
      z
        .object({
          credits: z
            .object({
              email: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                })
                .exactOptional(),
              externalFeeds: z
                .number()
                .meta({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                })
                .exactOptional(),
              sms: z
                .float32()
                .meta({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                })
                .exactOptional(),
              whatsapp: z
                .float32()
                .meta({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                })
                .exactOptional(),
              wpSubscribers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                })
                .exactOptional(),
            })
            .meta({ description: 'Credit details to update' })
            .exactOptional(),
          features: z
            .object({
              landingPage: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of landing pages' })
                .exactOptional(),
              salesUsers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Number of sales and service users | only available in ENT-V2',
                })
                .exactOptional(),
              users: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of multi-users' })
                .exactOptional(),
            })
            .meta({ description: 'Features details to update' })
            .exactOptional(),
          subAccountIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            )
            .meta({ description: 'List of sub-account ids' })
            .exactOptional(),
        })
        .meta({
          description: 'Details of the plan to be changed',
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
              schema: resolver(z.object({ id: z.string().exactOptional() })),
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
      z.object({
        all_features_access: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'All access to the features', examples: [true] }),
        email: z
          .email()
          .meta({
            description: 'Email address for the organization',
            examples: ['inviteuser@example.com'],
          }),
        groupIds: z
          .array(z.string().meta({ description: 'Group Id' }))
          .meta({
            description: 'Ids of Group',
            examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
          })
          .exactOptional(),
        privileges: z.array(
          z
            .object({
              feature: z
                .enum([
                  'my_plan',
                  'api',
                  'user_management',
                  'app_management',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'analytics',
                  'security',
                ])
                .meta({ description: 'Feature name', examples: ['user_management'] })
                .exactOptional(),
              permissions: z
                .array(
                  z
                    .enum([
                      'all',
                      'none',
                      'create',
                      'edit_delete',
                      'download_data',
                      'create_alerts',
                    ])
                    .meta({
                      examples: [
                        "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                      ],
                    }),
                )
                .meta({ description: 'Permissions for a given feature' })
                .exactOptional(),
            })
            .meta({
              description: 'Privileges given to the user',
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
                z.object({
                  message: z
                    .string()
                    .meta({ description: 'Action success message' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ action: z.enum(['resend', 'cancel']), email: z.string() })),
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
    validator('param', z.object({ email: z.string() })),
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
                z
                  .object({
                    email: z
                      .string()
                      .meta({
                        description: 'Email address of the user.',
                        examples: ['invitedUser@company.com'],
                      }),
                    feature_access: z
                      .object({
                        analytics: z
                          .array(
                            z
                              .string()
                              .meta({
                                description: 'Permission details',
                                examples: [
                                  ['create_alerts', 'download_data', 'my_looks', 'explore_create'],
                                ],
                              }),
                          )
                          .meta({ description: 'Permission on analytics' })
                          .exactOptional(),
                        api_keys: z
                          .array(
                            z
                              .string()
                              .meta({ description: 'Permission details', examples: ['all'] }),
                          )
                          .meta({ description: 'Permission on api keys' })
                          .exactOptional(),
                        apps_management: z
                          .array(
                            z
                              .string()
                              .meta({ description: 'Permission details', examples: ['all'] }),
                          )
                          .meta({ description: 'Permission on apps management' })
                          .exactOptional(),
                        create_sub_organizations: z
                          .array(
                            z
                              .string()
                              .meta({ description: 'Permission details', examples: ['all'] }),
                          )
                          .meta({ description: 'Permission on create sub-accounts' })
                          .exactOptional(),
                        manage_sub_organizations: z
                          .array(
                            z
                              .string()
                              .meta({ description: 'Permission details', examples: ['all'] }),
                          )
                          .meta({ description: 'Permission on manage sub-accounts' })
                          .exactOptional(),
                        my_plan: z
                          .array(
                            z
                              .string()
                              .meta({ description: 'Permission details', examples: ['all'] }),
                          )
                          .meta({ description: 'Permission on my plan' })
                          .exactOptional(),
                        sub_organization_groups: z
                          .array(
                            z
                              .string()
                              .meta({
                                description: 'Permission details',
                                examples: [['create', 'edit_delete']],
                              }),
                          )
                          .meta({ description: 'Permission on groups' })
                          .exactOptional(),
                        user_management: z
                          .array(
                            z
                              .string()
                              .meta({ description: 'Permission details', examples: ['none'] }),
                          )
                          .meta({ description: 'Permission on user management' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Granular feature permissions given to the user.' }),
                    groups: z.array(
                      z
                        .object({
                          id: z
                            .string()
                            .meta({
                              description: 'group identifier',
                              examples: ['6cbcxxxxxxxxxxxxxxxx457a'],
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Group name', examples: ['Staff'] })
                            .exactOptional(),
                        })
                        .meta({ description: 'Groups details' }),
                    ),
                    status: z
                      .string()
                      .meta({
                        description: 'Status of the invited user.',
                        examples: ['active / pending'],
                      }),
                  })
                  .meta({ description: 'Check admin user permissions' }),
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
    validator('param', z.object({ email: z.string() })),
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
    validator('param', z.object({ email: z.string() })),
    validator(
      'json',
      z.object({
        all_features_access: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'All access to the features', examples: [true] }),
        privileges: z.array(
          z
            .object({
              feature: z
                .enum([
                  'user_management',
                  'api',
                  'my_plan',
                  'apps_management',
                  'analytics',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'security',
                ])
                .meta({ description: 'feature name', examples: ['user_management'] })
                .exactOptional(),
              permissions: z
                .array(
                  z.enum([
                    'all',
                    'none',
                    'create',
                    'edit_delete',
                    'create_alerts',
                    'download_data',
                    'my_looks',
                    'explore_create',
                  ]),
                )
                .meta({ description: 'Permission for the feature', examples: [['all']] })
                .exactOptional(),
            })
            .meta({ description: 'Permission on features' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
