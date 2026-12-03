import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, GetSsoTokenSchema, ErrorModelResponse } from '../components'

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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ id: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Group ID',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid request' },
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          groupName: Type.String({
            description: 'The name of the group of sub-accounts',
            examples: ['My group'],
          }),
          subAccountIds: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'Pass the list of sub-account Ids to be included in the group',
              examples: [[234322, 325553, 893432]],
            }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Delete sub-account from group',
      tags: ['Master account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          subAccountIds: Type.Array(Type.Integer(), {
            description: 'List of sub-account ids',
            examples: [[423432, 234323, 87678]],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        createdAt: Type.Optional(
                          Type.String({ description: 'Group creation date' }),
                        ),
                        groupName: Type.Optional(Type.String({ description: 'Name of the group' })),
                        id: Type.Optional(Type.String({ description: 'Group id' })),
                      }),
                    ),
                    'sub-accounts': Type.Optional(
                      Type.Array(
                        Type.Object({
                          companyName: Type.Optional(
                            Type.String({ description: 'Name of the sub-account organzation' }),
                          ),
                          createdAt: Type.Optional(
                            Type.String({
                              description: 'Creation date of the sub-account organzation',
                            }),
                          ),
                          id: Type.Optional(
                            Type.Integer({ description: 'Id of the sub-account organzation' }),
                          ),
                        }),
                      ),
                    ),
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({ description: 'Email address of the user' }),
                          ),
                          firstName: Type.Optional(
                            Type.String({ description: 'First name of the user' }),
                          ),
                          lastName: Type.Optional(
                            Type.String({ description: 'Last name of the user' }),
                          ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'GET a group details',
      tags: ['Master account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Update a group of sub-accounts',
      tags: ['Master account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          groupName: Type.Optional(
            Type.String({
              description: 'The name of the group of sub-accounts',
              examples: ['My group'],
            }),
          ),
          subAccountIds: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'Pass the list of sub-account Ids to be included in the group',
              examples: [[234322, 325553, 893432]],
            }),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Delete a group',
      tags: ['Master account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      groupName: Type.Optional(
                        Type.String({ description: 'The name of the group of sub-accounts' }),
                      ),
                      id: Type.Optional(Type.String({ description: 'Unique id of the group' })),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.String({
                            description: 'Email address of the user.',
                            examples: ['master-user@company.com'],
                          }),
                          feature_access: Type.Object(
                            {
                              analytics: Type.Optional(
                                Type.Array(
                                  Type.String({
                                    examples: [
                                      [
                                        'download_data',
                                        'create_alerts',
                                        'my_looks',
                                        'explore_create',
                                      ],
                                    ],
                                  }),
                                  { description: 'Analytics dashboard accessibility' },
                                ),
                              ),
                              api_keys: Type.Optional(
                                Type.Array(Type.String({ examples: ['all / none'] }), {
                                  description: 'Api keys accessiblity.',
                                }),
                              ),
                              apps_management: Type.Optional(
                                Type.Array(Type.String({ examples: ['all / none'] }), {
                                  description:
                                    'Apps management accessiblity | Not available in\nENTv2',
                                }),
                              ),
                              create_sub_organizations: Type.Optional(
                                Type.Array(Type.String({ examples: ['all / none'] }), {
                                  description:
                                    'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                                }),
                              ),
                              manage_sub_organizations: Type.Optional(
                                Type.Array(Type.String({ examples: ['all / none'] }), {
                                  description:
                                    'Authorization to manage and access sub-organizations\nin the admin account.',
                                }),
                              ),
                              my_plan: Type.Optional(
                                Type.Array(Type.String({ examples: ['all / none'] }), {
                                  description: 'My plan accessiblity.',
                                }),
                              ),
                              sub_organization_groups: Type.Optional(
                                Type.Array(Type.String({ examples: [['create', 'edit_delete']] }), {
                                  description:
                                    'Group creation, modification or deletion\naccessibility',
                                }),
                              ),
                              user_management: Type.Optional(
                                Type.Array(Type.String({ examples: ['all / none'] }), {
                                  description: 'User management accessiblity.',
                                }),
                              ),
                            },
                            {
                              description:
                                'Feature accessiblity given to the user. (Required only\nif status is active)',
                            },
                          ),
                          groups: Type.Object(
                            {
                              id: Type.Optional(
                                Type.String({
                                  description: 'group id',
                                  examples: ['a5c4f22c08d9ed37ef1ca342'],
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'group name', examples: ['My group'] }),
                              ),
                            },
                            { description: 'Admin user groups list' },
                          ),
                          is_owner: Type.String({
                            description: 'Flag for indicating is user owner of the organization.',
                            examples: [false],
                          }),
                          status: Type.String({
                            description: 'Status of the invited user.',
                            examples: ['active'],
                          }),
                        }),
                        { description: 'Get invited users list' },
                      ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      domain: Type.Optional(Type.String()),
                      ip: Type.Optional(Type.String()),
                      transactional: Type.Optional(Type.Boolean()),
                    }),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    billingInfo: Type.Optional(
                      Type.Object(
                        {
                          address: Type.Optional(
                            Type.Object(
                              {
                                countryCode: Type.Optional(
                                  Type.String({ description: 'Country code' }),
                                ),
                                locality: Type.Optional(Type.String({ description: 'Locality' })),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code' }),
                                ),
                                stateCode: Type.Optional(
                                  Type.String({ description: 'State code' }),
                                ),
                                streetAddress: Type.Optional(
                                  Type.String({ description: 'Street address' }),
                                ),
                              },
                              { description: 'Billing address of master account' },
                            ),
                          ),
                          companyName: Type.Optional(
                            Type.String({ description: 'Company name of master account' }),
                          ),
                          email: Type.Optional(
                            Type.String({ description: 'Billing email id of master account' }),
                          ),
                          name: Type.Optional(
                            Type.Object(
                              {
                                familyName: Type.Optional(
                                  Type.String({ description: 'Last name for billing' }),
                                ),
                                givenName: Type.Optional(
                                  Type.String({ description: 'First name for billing' }),
                                ),
                              },
                              { description: 'Billing name of master account holder' },
                            ),
                          ),
                        },
                        { description: 'Billing details of the master account organization' },
                      ),
                    ),
                    companyName: Type.Optional(
                      Type.String({ description: 'Company name of master account organization' }),
                    ),
                    currencyCode: Type.Optional(
                      Type.String({
                        description: 'Currency code of the master account organization',
                      }),
                    ),
                    email: Type.Optional(
                      Type.String({ description: 'Email id of master account' }),
                    ),
                    id: Type.Optional(
                      Type.Integer({
                        description: 'Unique identifier of the master account organization',
                      }),
                    ),
                    planInfo: Type.Optional(
                      Type.Object(
                        {
                          currencyCode: Type.Optional(
                            Type.String({ description: 'Plan currency' }),
                          ),
                          features: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the feature' }),
                                ),
                                quantity: Type.Optional(
                                  Type.Integer({ description: 'Quantity provided in the plan' }),
                                ),
                                quantityWithOverages: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                                  }),
                                ),
                                remaining: Type.Optional(
                                  Type.Integer({ description: 'Quantity remaining in the plan' }),
                                ),
                                unitValue: Type.Optional(
                                  Type.String({ description: 'Unit value of the feature' }),
                                ),
                                used: Type.Optional(
                                  Type.Integer({ description: 'Quantity consumed by master' }),
                                ),
                                usedOverages: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                                  }),
                                ),
                              }),
                              { description: 'List of provided features in the plan' },
                            ),
                          ),
                          nextBillingAt: Type.Optional(
                            Type.Integer({ description: 'Timestamp of next billing date' }),
                          ),
                          planPeriod: Type.Optional(
                            Type.Union([Type.Literal('month'), Type.Literal('year')], {
                              description: 'Plan period type',
                            }),
                          ),
                          price: Type.Optional(Type.Number({ description: 'Plan amount' })),
                          subAccounts: Type.Optional(
                            Type.Integer({ description: 'Number of sub-accounts' }),
                          ),
                        },
                        { description: 'Plan details' },
                      ),
                    ),
                    timezone: Type.Optional(
                      Type.String({ description: 'Timezone of the master account organization' }),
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
              schema: resolver(toStandardSchemaV1(GetSsoTokenSchema)),
            },
          },
          description: 'Session token',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid email address' },
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          email: Type.String({
            description: 'User email of admin account',
            examples: ['vipin+ent-user@brevo.com'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({ description: 'Total number of subaccounts' }),
                    ),
                    subAccounts: Type.Optional(
                      Type.Array(
                        Type.Object({
                          active: Type.Boolean({
                            description: 'Whether the sub-account is active or not',
                          }),
                          companyName: Type.String({
                            description: 'Name of the sub-account company',
                          }),
                          createdAt: Type.Integer({
                            description: 'Timestamp when the sub-account was created',
                          }),
                          groups: Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.String({ description: 'Group identifier' })),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the group' }),
                              ),
                            }),
                            { description: 'Group details' },
                          ),
                          id: Type.Integer({ description: 'id of the sub-account' }),
                        }),
                      ),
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
      toStandardSchemaV1(
        Type.Object({
          offset: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          limit: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({
                      description: 'ID of the sub-account created',
                      examples: [5],
                    }),
                  }),
                ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object(
          {
            companyName: Type.String({ description: 'Set the name of the sub-account company' }),
            email: Type.String({ description: 'Email address for the organization' }),
            groupIds: Type.Optional(
              Type.Array(Type.String(), { description: 'Set the group(s) for the sub-account' }),
            ),
            language: Type.Optional(
              Type.Union(
                [
                  Type.Literal('en'),
                  Type.Literal('fr'),
                  Type.Literal('it'),
                  Type.Literal('es'),
                  Type.Literal('pt'),
                  Type.Literal('de'),
                ],
                { description: 'Set the language of the sub-account' },
              ),
            ),
            timezone: Type.Optional(
              Type.String({ description: 'Set the timezone of the sub-account' }),
            ),
          },
          {
            examples: [
              {
                companyName: 'Test Sub-account',
                email: 'test-sub@example.com',
                groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
                language: 'fr',
                timezone: 'Europe/Paris',
              },
            ],
          },
        ),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'IP has been associated with sub-accounts successfully',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid id', message: 'Invalid request' },
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.Integer(), {
            description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
            examples: [[234322, 325553, 893432]],
          }),
          ip: Type.String({ description: 'IP address', examples: ['103.11.32.88'] }),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.Integer(), {
            description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
            examples: [[234322, 325553, 893432]],
          }),
          ip: Type.String({ description: 'IP address', examples: ['103.11.32.88'] }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    key: Type.String({
                      description: 'API key',
                      examples: ['xkeysib-21881axxxxxcc92e04-mIrexxxx7z'],
                    }),
                    status: Type.String({
                      description: 'Status of the API operation.',
                      examples: ['success'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'API key',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'id should be a positive number' },
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Integer({
            description: 'Id of the sub-account organization',
            examples: [3232323],
          }),
          name: Type.String({ description: 'Name of the API key', examples: ['My Api Key'] }),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(GetSsoTokenSchema)),
            },
          },
          description: 'Session token',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 'invalid_parameter', message: 'Invalid sub-account id.' },
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(
            Type.String({
              description: 'User email of sub-account organization',
              examples: ['vipin+subaccount@brevo.com'],
            }),
          ),
          id: Type.Integer({
            description: 'Id of the sub-account organization',
            examples: [3232323],
          }),
          target: Type.Optional(
            Type.Union(
              [
                Type.Literal('automation'),
                Type.Literal('email_campaign'),
                Type.Literal('contacts'),
                Type.Literal('landing_pages'),
                Type.Literal('email_transactional'),
                Type.Literal('senders'),
                Type.Literal('sms_campaign'),
                Type.Literal('sms_transactional'),
              ],
              {
                description:
                  '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
                examples: ['contacts'],
              },
            ),
          ),
          url: Type.Optional(
            Type.String({
              description:
                'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
              examples: ['https://app.brevo.com/senders/domain/list'],
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    companyName: Type.Optional(
                      Type.String({ description: 'Sub-account company name' }),
                    ),
                    email: Type.Optional(
                      Type.String({ description: 'Email id of the sub-account organization' }),
                    ),
                    groups: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Group id' })),
                          name: Type.Optional(Type.String({ description: 'Name of the group' })),
                        }),
                        { description: 'List of groups associated with the sub-account' },
                      ),
                    ),
                    name: Type.Optional(
                      Type.String({ description: 'Name of the sub-account user' }),
                    ),
                    planInfo: Type.Optional(
                      Type.Object(
                        {
                          credits: Type.Optional(
                            Type.Object(
                              {
                                emails: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Quantity of email messaging limits provided',
                                        }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({
                                          description: 'Available email messaging limits for use',
                                        }),
                                      ),
                                    },
                                    { description: 'Email credits remaining on the sub-account' },
                                  ),
                                ),
                                externalFeeds: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Quantity of externalFeeds messaging limits\nprovided',
                                        }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Available externalFeeds messaging limits for use',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'externalFeeds credits remaining on the sub-account',
                                    },
                                  ),
                                ),
                                sms: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description: 'Quantity of SMS messaging limits provided',
                                        }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({
                                          description: 'Available SMS messaging limits for use',
                                        }),
                                      ),
                                    },
                                    { description: 'SMS credits remaining on the sub-account' },
                                  ),
                                ),
                                whatsapp: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Quantity of whatsapp messaging limits provided',
                                        }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Available whatsapp messaging limits for use',
                                        }),
                                      ),
                                    },
                                    {
                                      description: 'Whatsapp credits remaining on the sub-account',
                                    },
                                  ),
                                ),
                                wpSubscribers: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description: 'Quantity of Push sending limits provided',
                                        }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({
                                          description: 'Available Push sending limits for use',
                                        }),
                                      ),
                                    },
                                    { description: 'Push credits remaining on the sub-account' },
                                  ),
                                ),
                              },
                              {
                                description:
                                  'Credits quota and remaining credits on the sub-account',
                              },
                            ),
                          ),
                          features: Type.Optional(
                            Type.Object(
                              {
                                inbox: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({ description: 'Quantity of inbox provided' }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({ description: 'Available inboxes for use' }),
                                      ),
                                    },
                                    { description: 'Inbox details / Not applicable on ENTv2' },
                                  ),
                                ),
                                landingPage: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description: 'Quantity of landing pages provided',
                                        }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({
                                          description: 'Available landing pages for use',
                                        }),
                                      ),
                                    },
                                    {
                                      description: 'Landing page details / Not applicable on ENTv2',
                                    },
                                  ),
                                ),
                                salesUsers: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description: 'Quantity of sales users provided',
                                        }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({
                                          description: 'Available sales users for use',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Sales and service users to use phone, sales and\nconversations',
                                    },
                                  ),
                                ),
                                users: Type.Optional(
                                  Type.Object(
                                    {
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description: 'Quantity of marketing users provided',
                                        }),
                                      ),
                                      remaining: Type.Optional(
                                        Type.Integer({
                                          description: 'Available marketing users for use',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Marketing users to manage the marketing channels',
                                    },
                                  ),
                                ),
                              },
                              { description: 'Features available on the sub-account' },
                            ),
                          ),
                          planType: Type.Optional(Type.String({ description: 'type of the plan' })),
                        },
                        { description: 'Sub-account plan details' },
                      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 'document_not_found', message: 'Sub-account 2039885 was not found' },
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            analytics: Type.Optional(
              Type.Boolean({
                description:
                  "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
              }),
            ),
            automation: Type.Optional(
              Type.Boolean({
                description: 'Set this field to enable or disable Automation on the\nsub-account',
              }),
            ),
            conversations: Type.Optional(
              Type.Boolean({
                description:
                  'Set this field to enable or disable Conversations on the\nsub-account',
              }),
            ),
            crm: Type.Optional(
              Type.Boolean({
                description: 'Set this field to enable or disable Sales CRM on the sub-account',
              }),
            ),
            'email-campaigns': Type.Optional(
              Type.Boolean({
                description:
                  'Set this field to enable or disable Email Campaigns on the\nsub-account',
              }),
            ),
            'facebook-ads': Type.Optional(
              Type.Boolean({
                description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
              }),
            ),
            inbox: Type.Optional(
              Type.Boolean({
                description:
                  'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
              }),
            ),
            'landing-pages': Type.Optional(
              Type.Boolean({
                description:
                  'Set this field to enable or disable Landing pages on the\nsub-account',
              }),
            ),
            meetings: Type.Optional(
              Type.Boolean({
                description: 'Set this field to enable or disable Meetings on the sub-account',
              }),
            ),
            'sms-campaigns': Type.Optional(
              Type.Boolean({
                description:
                  'Set this field to enable or disable SMS Marketing on the\nsub-account',
              }),
            ),
            'transactional-emails': Type.Optional(
              Type.Boolean({
                description:
                  'Set this field to enable or disable Transactional Email on the\nsub-account',
              }),
            ),
            'transactional-sms': Type.Optional(
              Type.Boolean({
                description:
                  'Set this field to enable or disable Transactional SMS on the\nsub-account',
              }),
            ),
            'web-push': Type.Optional(
              Type.Boolean({
                description: 'Set this field to enable or disable Web Push on the sub-account',
              }),
            ),
            whatsapp: Type.Optional(
              Type.Boolean({
                description:
                  'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
              }),
            ),
          },
          {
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
          },
        ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            credits: Type.Optional(
              Type.Object(
                {
                  email: Type.Optional(
                    Type.Integer({
                      description:
                        'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                    }),
                  ),
                  externalFeeds: Type.Optional(
                    Type.Number({
                      description:
                        'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                    }),
                  ),
                  sms: Type.Optional(
                    Type.Number({
                      description:
                        'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                    }),
                  ),
                  whatsapp: Type.Optional(
                    Type.Number({
                      description:
                        'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                    }),
                  ),
                  wpSubscribers: Type.Optional(
                    Type.Integer({
                      description:
                        'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                    }),
                  ),
                },
                { description: 'Credit details to update' },
              ),
            ),
            features: Type.Optional(
              Type.Object(
                {
                  inbox: Type.Optional(
                    Type.Integer({ description: 'Number of inboxes / Not required on ENTv2' }),
                  ),
                  landingPage: Type.Optional(
                    Type.Integer({ description: 'Number of landing pages' }),
                  ),
                  salesUsers: Type.Optional(
                    Type.Integer({
                      description: 'Number of sales and service users | only available in ENT-V2',
                    }),
                  ),
                  users: Type.Optional(Type.Integer({ description: 'Number of multi-users' })),
                },
                { description: 'Features details to update' },
              ),
            ),
          },
          {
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
          },
        ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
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
      toStandardSchemaV1(
        Type.Object(
          {
            credits: Type.Optional(
              Type.Object(
                {
                  email: Type.Optional(
                    Type.Integer({
                      description:
                        'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                    }),
                  ),
                  externalFeeds: Type.Optional(
                    Type.Number({
                      description:
                        'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                    }),
                  ),
                  sms: Type.Optional(
                    Type.Number({
                      description:
                        'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                    }),
                  ),
                  whatsapp: Type.Optional(
                    Type.Number({
                      description:
                        'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                    }),
                  ),
                  wpSubscribers: Type.Optional(
                    Type.Integer({
                      description:
                        'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                    }),
                  ),
                },
                { description: 'Credit details to update' },
              ),
            ),
            features: Type.Optional(
              Type.Object(
                {
                  landingPage: Type.Optional(
                    Type.Integer({ description: 'Number of landing pages' }),
                  ),
                  salesUsers: Type.Optional(
                    Type.Integer({
                      description: 'Number of sales and service users | only available in ENT-V2',
                    }),
                  ),
                  users: Type.Optional(Type.Integer({ description: 'Number of multi-users' })),
                },
                { description: 'Features details to update' },
              ),
            ),
            subAccountIds: Type.Optional(
              Type.Array(Type.Integer(), { description: 'List of sub-account ids' }),
            ),
          },
          {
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
          },
        ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ id: Type.Optional(Type.String()) })),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          all_features_access: Type.Union([Type.Literal(true), Type.Literal(false)], {
            description: 'All access to the features',
            examples: [true],
          }),
          email: Type.String({
            format: 'email',
            description: 'Email address for the organization',
            examples: ['inviteuser@example.com'],
          }),
          groupIds: Type.Optional(
            Type.Array(Type.String({ description: 'Group Id' }), {
              description: 'Ids of Group',
              examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
            }),
          ),
          privileges: Type.Array(
            Type.Object(
              {
                feature: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('my_plan'),
                      Type.Literal('api'),
                      Type.Literal('user_management'),
                      Type.Literal('app_management'),
                      Type.Literal('sub_organization_groups'),
                      Type.Literal('create_sub_organizations'),
                      Type.Literal('manage_sub_organizations'),
                      Type.Literal('analytics'),
                      Type.Literal('security'),
                    ],
                    { description: 'Feature name', examples: ['user_management'] },
                  ),
                ),
                permissions: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('all'),
                        Type.Literal('none'),
                        Type.Literal('create'),
                        Type.Literal('edit_delete'),
                        Type.Literal('download_data'),
                        Type.Literal('create_alerts'),
                      ],
                      {
                        examples: [
                          "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                        ],
                      },
                    ),
                    { description: 'Permissions for a given feature' },
                  ),
                ),
              },
              {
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
              },
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String({ description: 'Action success message' })),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Resend / cancel admin user invitation',
      tags: ['Master account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([Type.Literal('resend'), Type.Literal('cancel')]),
          email: Type.String(),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Revoke an admin user',
      tags: ['Master account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      email: Type.String({
                        description: 'Email address of the user.',
                        examples: ['invitedUser@company.com'],
                      }),
                      feature_access: Type.Object(
                        {
                          analytics: Type.Optional(
                            Type.Array(
                              Type.String({
                                description: 'Permission details',
                                examples: [
                                  ['create_alerts', 'download_data', 'my_looks', 'explore_create'],
                                ],
                              }),
                              { description: 'Permission on analytics' },
                            ),
                          ),
                          api_keys: Type.Optional(
                            Type.Array(
                              Type.String({ description: 'Permission details', examples: ['all'] }),
                              { description: 'Permission on api keys' },
                            ),
                          ),
                          apps_management: Type.Optional(
                            Type.Array(
                              Type.String({ description: 'Permission details', examples: ['all'] }),
                              { description: 'Permission on apps management' },
                            ),
                          ),
                          create_sub_organizations: Type.Optional(
                            Type.Array(
                              Type.String({ description: 'Permission details', examples: ['all'] }),
                              { description: 'Permission on create sub-accounts' },
                            ),
                          ),
                          manage_sub_organizations: Type.Optional(
                            Type.Array(
                              Type.String({ description: 'Permission details', examples: ['all'] }),
                              { description: 'Permission on manage sub-accounts' },
                            ),
                          ),
                          my_plan: Type.Optional(
                            Type.Array(
                              Type.String({ description: 'Permission details', examples: ['all'] }),
                              { description: 'Permission on my plan' },
                            ),
                          ),
                          sub_organization_groups: Type.Optional(
                            Type.Array(
                              Type.String({
                                description: 'Permission details',
                                examples: [['create', 'edit_delete']],
                              }),
                              { description: 'Permission on groups' },
                            ),
                          ),
                          user_management: Type.Optional(
                            Type.Array(
                              Type.String({
                                description: 'Permission details',
                                examples: ['none'],
                              }),
                              { description: 'Permission on user management' },
                            ),
                          ),
                        },
                        { description: 'Granular feature permissions given to the user.' },
                      ),
                      groups: Type.Array(
                        Type.Object(
                          {
                            id: Type.Optional(
                              Type.String({
                                description: 'group identifier',
                                examples: ['6cbcxxxxxxxxxxxxxxxx457a'],
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({ description: 'Group name', examples: ['Staff'] }),
                            ),
                          },
                          { description: 'Groups details' },
                        ),
                      ),
                      status: Type.String({
                        description: 'Status of the invited user.',
                        examples: ['active / pending'],
                      }),
                    },
                    { description: 'Check admin user permissions' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
      },
      summary: 'Change admin user permissions',
      tags: ['Master account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          all_features_access: Type.Union([Type.Literal(true), Type.Literal(false)], {
            description: 'All access to the features',
            examples: [true],
          }),
          privileges: Type.Array(
            Type.Object(
              {
                feature: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('user_management'),
                      Type.Literal('api'),
                      Type.Literal('my_plan'),
                      Type.Literal('apps_management'),
                      Type.Literal('analytics'),
                      Type.Literal('sub_organization_groups'),
                      Type.Literal('create_sub_organizations'),
                      Type.Literal('manage_sub_organizations'),
                      Type.Literal('security'),
                    ],
                    { description: 'feature name', examples: ['user_management'] },
                  ),
                ),
                permissions: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('all'),
                      Type.Literal('none'),
                      Type.Literal('create'),
                      Type.Literal('edit_delete'),
                      Type.Literal('create_alerts'),
                      Type.Literal('download_data'),
                      Type.Literal('my_looks'),
                      Type.Literal('explore_create'),
                    ]),
                    { description: 'Permission for the feature', examples: [['all']] },
                  ),
                ),
              },
              { description: 'Permission on features' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
