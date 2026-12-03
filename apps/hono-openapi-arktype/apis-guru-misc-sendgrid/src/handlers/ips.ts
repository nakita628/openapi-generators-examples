import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GlobalErrorResponseSchemaSchema,
  IpPoolResponseSchema,
  IpWarmupResponseSchema,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all assigned and unassigned IPs.**\n\nResponse includes warm up status, pools, assigned subusers, and reverse DNS info. The start_date field corresponds to when warmup started for that IP.\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
      operationId: 'GET_ips',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      assigned_at: 1482883200,
                      ip: '192.168.1.1',
                      pools: ['pool1', 'pool2'],
                      start_date: 1409616000,
                      subusers: ['tim@sendgrid.net'],
                      warmup: false,
                      whitelabeled: false,
                    },
                    {
                      assigned_at: 1482883200,
                      ip: '208.115.214.22',
                      pools: [],
                      rdns: 'o1.email.burgermail.com',
                      start_date: 1409616000,
                      subusers: [],
                      warmup: false,
                      whitelabeled: true,
                    },
                  ],
                },
              },
              schema: resolver(
                type(
                  type({
                    assigned_at: type('number.integer | null').describe(
                      'The date that the IP address was assigned to the user.',
                    ),
                    ip: type('string').describe('An IP address.'),
                    pools: type('string[]').describe(
                      'The IP pools that this IP has been added to.',
                    ),
                    'rdns?': type('string').describe('The reverse DNS record for this IP address.'),
                    start_date: type('number | null').describe(
                      'The date that the IP address was entered into warmup.',
                    ),
                    subusers: type('string[]').describe(
                      'The subusers that are able to send email from this IP.',
                    ),
                    warmup: type('boolean').describe(
                      'Indicates if this IP address is currently warming up.',
                    ),
                    whitelabeled: type('boolean').describe(
                      'Indicates if this IP address is associated with a reverse DNS record.',
                    ),
                  }),
                ).array(),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all IP addresses',
      tags: ['IP Addresses'],
    }),
    validator(
      'query',
      type({
        'ip?': 'string',
        'exclude_whitelabels?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subuser?': 'string',
        'sort_by_direction?': "'desc' | 'asc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips',
    describeRoute({
      description: '**This endpoint is for adding a(n) IP Address(es) to your account.**',
      operationId: 'POST_ips',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ips: [
                      { ip: '1.2.3.4', subusers: ['user', 'subuser1'] },
                      { ip: '1.2.3.5', subusers: ['user', 'subuser1'] },
                    ],
                    remaining_ips: 1,
                    warmup: true,
                  },
                },
              },
              schema: resolver(
                type({
                  ips: type(
                    type({
                      ip: type('string').describe('IP added to account.'),
                      subusers: type('string[]').describe('Array of usernames assigned a send IP.'),
                    }),
                  )
                    .array()
                    .describe('List of IP objects.'),
                  remaining_ips: type('number.integer').describe(
                    'The number of IPs that can still be added to the user.',
                  ),
                  warmup: type('boolean').describe('Whether or not the IPs are being warmed up.'),
                }),
              ),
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
                      { field: null, message: 'one or more subusers do not belong to this user' },
                    ],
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
      summary: 'Add IPs',
      tags: ['IP Addresses'],
    }),
    validator(
      'json',
      type({
        count: type('number.integer').describe('The amount of IPs to add to the account.'),
        'subusers?': type('string[]').describe('Array of usernames to be assigned a send IP.'),
        'warmup?': type('boolean').describe('Whether or not to warmup the IPs being added.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/assigned',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve only assigned IP addresses.**\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
      operationId: 'GET_ips-assigned',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ip: '167.89.21.3',
                      pools: ['new_test5'],
                      start_date: 1409616000,
                      warmup: true,
                    },
                  ],
                },
              },
              schema: resolver(
                type(
                  type({
                    ip: type('string').describe('The IP address.'),
                    pools: type('string[]').describe(
                      'The IP pools that this IP address has been added to.',
                    ),
                    start_date: type('number.integer').describe(
                      'The start date that this IP address was entered into warmup.',
                    ),
                    warmup: type('boolean').describe(
                      'Indicates if this IP address is currently warming up.',
                    ),
                  }),
                ).array(),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all assigned IPs',
      tags: ['IP Addresses'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/pools',
    describeRoute({
      description: '**This endpoint allows you to get all of your IP pools.**',
      operationId: 'GET_ips-pools',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: [{ name: 'marketing' }, { name: 'transactional' }] } },
              schema: resolver(type(IpPoolResponseSchema).array()),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all IP pools',
      tags: ['IP Pools'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/pools',
    describeRoute({
      description:
        '**This endpoint allows you to create an IP pool.**\n\nBefore you can create an IP pool, you need to activate the IP in your SendGrid account: \n\n1. Log into your SendGrid account.  \n1. Navigate to **Settings** and then select **IP Addresses**.  \n1. Find the IP address you want to activate and then click **Edit**.  \n1. Check **Allow my account to send mail using this IP address**.\n1. Click **Save**.',
      operationId: 'POST_ips-pools',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { name: 'marketing' } } },
              schema: resolver(IpPoolResponseSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create an IP pool',
      tags: ['IP Pools'],
    }),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of your new IP pool.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/pools/:pool_name',
    describeRoute({
      description:
        '**This endpoint allows you to get all of the IP addresses that are in a specific IP pool.**',
      operationId: 'GET_ips-pools-pool_name',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ips: ['192.168.1.1', '192.158.1.2', '192.138.2.1'],
                    pool_name: 'Sample',
                  },
                },
              },
              schema: resolver(
                type({
                  'ips?': type('string[]').describe('The IP addresses that belong to this pool.'),
                  'pool_name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe('The name of the IP pool.'),
                }),
              ),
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
                    errors: [{ field: 'error', message: 'Unable to locate specified IPs Pool' }],
                  },
                },
              },
              schema: resolver(
                type({
                  'errors?': type(
                    type({
                      'field?': type('string').describe('The name of the error.'),
                      'message?': type('string').describe(
                        'A message explaining why the IP addresses could not be listed.',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all the IPs in a specified pool',
      tags: ['IP Pools'],
    }),
    validator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ips/pools/:pool_name',
    describeRoute({
      description: '**This endpoint allows you to update the name of an IP pool.**',
      operationId: 'PUT_ips-pools-pool_name',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { name: 'new_pool_name' } } },
              schema: resolver(IpPoolResponseSchema),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'ip pool not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(
                    type({
                      'field?': 'unknown | null',
                      'message?': type('string').describe(
                        'A message explaining why the name of your IP pool could not be updated.',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Rename an IP pool',
      tags: ['IP Pools'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The new name for your IP pool.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name',
    describeRoute({
      description: '**This endpoint allows you to delete an IP pool.**',
      operationId: 'DELETE_ips-pools-pool_name',
      responses: {
        '204': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unable to locate specified IPs Pool' } } },
              schema: resolver(
                type({
                  'error?': type('string').describe(
                    'An error explaining why the pool could not be deleted.',
                  ),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete an IP pool',
      tags: ['IP Pools'],
    }),
    validator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/pools/:pool_name/ips',
    describeRoute({
      description:
        '**This endpoint allows you to add an IP address to an IP pool.**\n\nYou can add the same IP address to multiple pools. It may take up to 60 seconds for your IP address to be added to a pool after your request is made.\n\nBefore you can add an IP to a pool, you need to activate it in your SendGrid account:\n\n1. Log into your SendGrid account.  \n1. Navigate to **Settings** and then select **IP Addresses**.  \n1. Find the IP address you want to activate and then click **Edit**.  \n1. Check **Allow my account to send mail using this IP address**.\n1. Click **Save**.\n\nYou can retrieve all of your available IP addresses from the "Retrieve all IP addresses" endpoint.',
      operationId: 'POST_ips-pools-pool_name-ips',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ip: '000.00.00.0',
                    pools: ['test1'],
                    start_date: 1409616000,
                    warmup: true,
                  },
                },
              },
              schema: resolver(
                type({
                  ip: type('string').describe('The IP address.'),
                  pools: type('string[]').describe(
                    'The IP pools that this IP address has been added to.',
                  ),
                  start_date: type('number.integer').describe(
                    'A Unix timestamp indicating when the warmup process began for the added IP address.',
                  ),
                  warmup: type('boolean').describe('Indicates if the IP address is in warmup.'),
                }),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'resource not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(
                    type({
                      'field?': 'unknown | null',
                      'message?': type('string').describe(
                        'A message explaining why the IP address could not be added to the IP Pool.',
                      ),
                    }),
                  )
                    .array()
                    .describe('The error returned.'),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add an IP address to a pool',
      tags: ['IP Pools'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator(
      'json',
      type({
        'ip?': type('string').describe('The IP address that you want to add to the named pool.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name/ips/:ip',
    describeRoute({
      description: '**This endpoint allows you to remove an IP address from an IP pool.**',
      operationId: 'DELETE_ips-pools-pool_name-ips-ip',
      responses: {
        '204': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unable to locate specified IPs Pool' } } },
              schema: resolver(
                type({
                  'error?': type('string').describe(
                    'An error explaining why the IP address could not be removed from the IP pool.',
                  ),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove an IP address from a pool',
      tags: ['IP Pools'],
    }),
    validator('param', type({ pool_name: 'string', ip: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/remaining',
    describeRoute({
      description:
        '**This endpoint gets amount of IP Addresses that can still be created during a given period and the price of those IPs.**',
      operationId: 'GET_ips-remaining',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { results: [{ period: 'month', price_per_ip: 20, remaining: 2 }] },
                },
              },
              schema: resolver(
                type({
                  results: type(
                    type({
                      period: type('string').describe(
                        'The length of time until user can add more IPs.',
                      ),
                      price_per_ip: type('number').describe('The current cost to add an IP.'),
                      remaining: type('number.integer').describe(
                        'The number of IPs that can still be added to the user.',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get remaining IPs count',
      tags: ['IP Addresses'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/warmup',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all of your IP addresses that are currently warming up.**',
      operationId: 'GET_ips-warmup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: [{ ip: '0.0.0.0', start_date: 1409616000 }] } },
              schema: resolver(IpWarmupResponseSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all IPs currently in warmup',
      tags: ['IP Warmup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/warmup',
    describeRoute({
      description: '**This endpoint allows you to put an IP address into warmup mode.**',
      operationId: 'POST_ips-warmup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: [{ ip: '0.0.0.0', start_date: 1409616000 }] } },
              schema: resolver(IpWarmupResponseSchema),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'resource not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(
                    type({
                      'field?': 'unknown | null',
                      'message?': type('string').describe(
                        "A message explaining why the IP couldn't entered into warmup mode.",
                      ),
                    }),
                  )
                    .array()
                    .describe('The errors that were encountered.'),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Start warming up an IP address',
      tags: ['IP Warmup'],
    }),
    validator(
      'json',
      type({ 'ip?': type('string').describe('The IP address that you want to begin warming up.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/warmup/:ip_address',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the warmup status for a specific IP address.**\n\nYou can retrieve all of your warming IPs using the "Retrieve all IPs currently in warmup" endpoint.',
      operationId: 'GET_ips-warmup-ip_address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: [{ ip: '0.0.0.0', start_date: 1409616000 }] } },
              schema: resolver(IpWarmupResponseSchema),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'resource not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(
                    type({
                      'field?': 'unknown | null',
                      'message?': type('string').describe(
                        'A message explaining why the warmup status could not be retrieved.',
                      ),
                    }),
                  )
                    .array()
                    .describe('The errors that were encountered.'),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve the warmup status for a specific IP address',
      tags: ['IP Warmup'],
    }),
    validator('param', type({ ip_address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/warmup/:ip_address',
    describeRoute({
      description:
        '**This endpoint allows you to remove an IP address from warmup mode.**\n\nYour request will return a 204 status code if the specified IP was successfully removed from warmup mode. To retrieve details of the IP’s warmup status *before* removing it from warmup mode, call the  "Retrieve the warmpup status for a specific IP address" endpoint.',
      operationId: 'DELETE_ips-warmup-ip_address',
      responses: {
        '204': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'resource not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(
                    type({
                      'field?': 'unknown | null',
                      'message?': type('string').describe(
                        "A message explaining why the IP couldn't be removed from warmup.",
                      ),
                    }),
                  )
                    .array()
                    .describe('The errors that were encountered.'),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Stop warming up an IP address',
      tags: ['IP Warmup'],
    }),
    validator('param', type({ ip_address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:ip_address',
    describeRoute({
      description:
        '**This endpoint allows you to see which IP pools a particular IP address has been added to.**\n\nThe same IP address can be added to multiple IP pools.\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
      operationId: 'GET_ips-ip_address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ip: '000.00.00.0',
                    pools: ['test1'],
                    rdns: 'o1.em.example.com',
                    start_date: null,
                    subusers: ['subuser1', 'subuser2'],
                    warmup: false,
                    whitelabeled: true,
                  },
                },
              },
              schema: resolver(
                type({
                  ip: type('string').describe('The IP address.'),
                  pools: type('string[]').describe(
                    'The list of IP pools that this IP address belongs to.',
                  ),
                  rdns: type('string').describe('The reverse DNS record for this IP address.'),
                  start_date: type('number.integer | null').describe(
                    'The date that the IP address was entered into warmup.',
                  ),
                  subusers: type('string[]').describe(
                    'The subusers that can send email using this IP address.',
                  ),
                  warmup: type('boolean').describe(
                    'Indicates if this IP address is currently warming up.',
                  ),
                  whitelabeled: type('boolean').describe(
                    'Indicates if this IP address is associated with a reverse DNS record.',
                  ),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all IP pools an IP address belongs to',
      tags: ['IP Addresses'],
    }),
    validator('param', type({ ip_address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
