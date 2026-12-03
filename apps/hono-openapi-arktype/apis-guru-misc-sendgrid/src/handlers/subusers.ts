import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CategoryStatsSchema,
  GlobalErrorResponseSchemaSchema,
  MonitorSchema,
  SubuserSchema,
  SubuserPostSchema,
  SubuserStatsSchema,
} from '../components'

export const subusersHandler = new Hono()
  .get(
    '/subusers',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all of your subusers.**\n\nYou can choose to retrieve specific subusers as well as limit the results that come back from the API.',
      operationId: 'GET_subusers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      disabled: false,
                      email: 'example@example.com',
                      id: 1234,
                      username: 'example_subuser',
                    },
                    {
                      disabled: false,
                      email: 'example2@example.com',
                      id: 1234,
                      username: 'example_subuser2',
                    },
                  ],
                },
              },
              schema: resolver(type(SubuserSchema).array()),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: 'Unexpected error in API call. See HTTP response body for details.',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List all Subusers',
      tags: ['Subusers API'],
    }),
    validator(
      'query',
      type({
        'username?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers',
    describeRoute({
      description: '**This endpoint allows you to create a new subuser.**',
      operationId: 'POST_subusers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    authorization_token: '',
                    credit_allocation: { type: 'unlimited' },
                    email: 'example@example.com',
                    signup_session_token: '',
                    user_id: 1234,
                    username: 'example_subuser',
                  },
                },
              },
              schema: resolver(SubuserPostSchema),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { message: 'username exists' },
                      { message: 'unable to validate IPs at this time' },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ message: 'you dont have permission to access this resource' }],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ message: 'unable to validate IPs at this time' }] },
                },
              },
              schema: resolver(type({})),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create Subuser',
      tags: ['Subusers API'],
    }),
    validator(
      'json',
      type({
        email: type('string.email').describe('The email address of the subuser.'),
        ips: type('string.ip.v4[]').describe(
          'The IP addresses that should be assigned to this subuser.',
        ),
        password: type('string').describe(
          'The password this subuser will use when logging into SendGrid.',
        ),
        username: type('string').describe('The username for this subuser.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/reputations',
    describeRoute({
      description:
        '**This endpoint allows you to request the reputations for your subusers.**\n\nSubuser sender reputations give a good idea how well a sender is doing with regards to how recipients and recipient servers react to the mail that is being received. When a bounce, spam report, or other negative action happens on a sent email, it will affect your sender rating.',
      operationId: 'GET_subusers-reputations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { reputation: 99, username: 'example_subuser' },
                    { reputation: 95.2, username: 'example_subuser2' },
                  ],
                },
              },
              schema: resolver(
                type(
                  type({
                    reputation: type('number').describe(
                      'The sender reputation this subuser has attained.',
                    ),
                    username: type('string').describe('The subuser that has this reputation.f'),
                  }),
                ).array(),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve Subuser Reputations',
      tags: ['Subusers API'],
    }),
    validator('query', type({ 'usernames?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the email statistics for the given subusers.**\n\nYou may retrieve statistics for up to 10 different subusers by including an additional _subusers_ parameter for each additional subuser.',
      operationId: 'GET_subusers-stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      date: '2015-10-01',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-02',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-03',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-04',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-05',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-06',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-07',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-08',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-09',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                    {
                      date: '2015-10-10',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'Matt_subuser',
                          type: 'subuser',
                        },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(CategoryStatsSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve email statistics for your subusers.',
      tags: ['Subuser Statistics'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'aggregated_by?': "'day' | 'week' | 'month'",
        subusers: 'string',
        start_date: 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/monthly',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the monthly email statistics for all subusers over the given date range.**\n\nWhen using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics:\n`bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.',
      operationId: 'GET_subusers-stats-monthly',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2016-02-01',
                    stats: [
                      {
                        first_name: 'John',
                        last_name: 'Doe',
                        metrics: {
                          blocks: 0,
                          bounce_drops: 0,
                          bounces: 0,
                          clicks: 0,
                          deferred: 0,
                          delivered: 0,
                          invalid_emails: 0,
                          opens: 1,
                          processed: 0,
                          requests: 100,
                          spam_report_drops: 0,
                          spam_reports: 99,
                          unique_clicks: 0,
                          unique_opens: 0,
                          unsubscribe_drops: 0,
                          unsubscribes: 0,
                        },
                        name: 'user1',
                        type: 'subuser',
                      },
                      {
                        first_name: 'Jane',
                        last_name: 'Doe',
                        metrics: {
                          blocks: 0,
                          bounce_drops: 0,
                          bounces: 0,
                          clicks: 5,
                          deferred: 0,
                          delivered: 0,
                          invalid_emails: 0,
                          opens: 10,
                          processed: 10,
                          requests: 10,
                          spam_report_drops: 0,
                          spam_reports: 0,
                          unique_clicks: 0,
                          unique_opens: 0,
                          unsubscribe_drops: 0,
                          unsubscribes: 0,
                        },
                        name: 'user2',
                        type: 'subuser',
                      },
                    ],
                  },
                },
              },
              schema: resolver(SubuserStatsSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve monthly stats for all subusers',
      tags: ['Subuser Statistics'],
    }),
    validator(
      'query',
      type({
        date: 'string',
        'subuser?': 'string',
        'sort_by_metric?':
          "'blocks' | 'bounces' | 'clicks' | 'delivered' | 'opens' | 'requests' | 'unique_clicks' | 'unique_opens' | 'unsubscribes'",
        'sort_by_direction?': "'desc' | 'asc'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/sums',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the total sums of each email statistic metric for all subusers over the given date range.**',
      operationId: 'GET_subusers-stats-sums',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { date: '2015-10-11', stats: [] } } },
              schema: resolver(CategoryStatsSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve the totals for each email statistic metric for all subusers.',
      tags: ['Subuser Statistics'],
    }),
    validator(
      'query',
      type({
        'sort_by_direction?': "'desc' | 'asc'",
        start_date: 'string',
        'end_date?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'aggregated_by?': 'string',
        'sort_by_metric?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name',
    describeRoute({
      description:
        '**This endpoint allows you to delete a subuser.**\n\nThis is a permanent action. Once deleted, a subuser cannot be retrieved.',
      operationId: 'DELETE_subusers-subuser_name',
      responses: {
        '204': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a subuser',
      tags: ['Subusers API'],
    }),
    validator('param', type({ subuser_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subusers/:subuser_name',
    describeRoute({
      description: '**This endpoint allows you to enable or disable a subuser.**',
      operationId: 'PATCH_subusers-subuser_name',
      responses: {
        '204': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ message: 'invalid username' }, { message: 'no fields provided' }],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'unable to enable user' }] } } },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Enable/disable a subuser',
      tags: ['Subusers API'],
    }),
    validator('param', type({ subuser_name: 'string' })),
    validator(
      'json',
      type({
        'disabled?': type('boolean').describe(
          'Whether or not this subuser is disabled. True means disabled, False means enabled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/ips',
    describeRoute({
      description:
        "**This endpoint allows you update your subusers' assigned IP.**\n\nEach subuser should be assigned to an IP address from which all of this subuser's mail will be sent. Often, this is the same IP as the parent account, but each subuser can have one or more of their own IP addresses as well. \n\nMore information:\n\n* [How to request more IPs](https://sendgrid.com/docs/ui/account-and-settings/dedicated-ip-addresses/)\n* [Setup Reverse DNS](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-reverse-dns/)",
      operationId: 'PUT_subusers-subuser_name-ips',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { ips: ['127.0.0.1'] } } },
              schema: resolver(
                type({
                  'ips?': type('string.ip.v4[]').describe(
                    'The IP addresses that are assigned to the subuser.',
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update IPs assigned to a subuser',
      tags: ['Subusers API'],
    }),
    validator('param', type({ subuser_name: 'string' })),
    validator(
      'json',
      type('string.ip.v4[]').describe('The IP addresses you would like to assign to the subuser.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/monitor',
    describeRoute({
      operationId: 'GET_subusers-subuser_name-monitor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'example@example.com', frequency: 500 } } },
              schema: resolver(MonitorSchema),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ field: null, message: 'No monitor settings for this user' }],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve monitor settings for a subuser',
      tags: ['Subuser Monitor Settings'],
    }),
    validator('param', type({ subuser_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/monitor',
    describeRoute({
      operationId: 'PUT_subusers-subuser_name-monitor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'example@example.com', frequency: 500 } } },
              schema: resolver(MonitorSchema),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: 'email', message: 'Email is required' }] } },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Monitor Settings for a subuser',
      tags: ['Subuser Monitor Settings'],
    }),
    validator('param', type({ subuser_name: 'string' })),
    validator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers/:subuser_name/monitor',
    describeRoute({
      operationId: 'POST_subusers-subuser_name-monitor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'example@example.com', frequency: 50000 } } },
              schema: resolver(MonitorSchema),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'User already has a monitor' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create monitor settings',
      tags: ['Subuser Monitor Settings'],
    }),
    validator('param', type({ subuser_name: 'string' })),
    validator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name/monitor',
    describeRoute({
      operationId: 'DELETE_subusers-subuser_name-monitor',
      responses: {
        '204': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ field: null, message: 'No monitor settings for this user' }],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete monitor settings',
      tags: ['Subuser Monitor Settings'],
    }),
    validator('param', type({ subuser_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/stats/monthly',
    describeRoute({
      description:
        '**This endpoint allows you to retrive the monthly email statistics for a specific subuser.**\n\nWhen using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics:\n`bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.',
      operationId: 'GET_subusers-subuser_name-stats-monthly',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2016-02-01',
                    stats: [
                      {
                        first_name: 'John',
                        last_name: 'Doe',
                        metrics: {
                          blocks: 0,
                          bounce_drops: 0,
                          bounces: 0,
                          clicks: 5,
                          deferred: 0,
                          delivered: 0,
                          invalid_emails: 0,
                          opens: 10,
                          processed: 10,
                          requests: 10,
                          spam_report_drops: 0,
                          spam_reports: 0,
                          unique_clicks: 0,
                          unique_opens: 0,
                          unsubscribe_drops: 0,
                          unsubscribes: 0,
                        },
                        name: 'user1',
                        type: 'subuser',
                      },
                    ],
                  },
                },
              },
              schema: resolver(SubuserStatsSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve the monthly email statistics for a single subuser',
      tags: ['Subuser Statistics'],
    }),
    validator('param', type({ subuser_name: 'string' })),
    validator(
      'query',
      type({
        date: 'string',
        'sort_by_metric?': 'string',
        'sort_by_direction?': "'desc' | 'asc'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
