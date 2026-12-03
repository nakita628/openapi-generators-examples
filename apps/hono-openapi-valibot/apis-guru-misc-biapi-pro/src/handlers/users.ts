import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountSchema,
  AccountLogSchema,
  AccountTypeSchema,
  AlertSchema,
  CategorySchema,
  ConnectionSchema,
  ConnectionLogSchema,
  ConnectionSourceSchema,
  ProfileSchema,
  TransactionSchema,
  TransactionInformationSchema,
  TransactionsClusterSchema,
  UserSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  users: v.array(UserSchema),
                }),
              ),
            },
          },
          description: 'users',
        },
      },
      summary: 'Get users',
      tags: ['Users management'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful GET on User resource',
        },
      },
      summary: 'Get a user',
      tags: ['Users management', 'PFM', 'Authentication'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user',
    describeRoute({
      description: 'This endpoint deletes the user.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful DELETE on User resource',
        },
      },
      summary: 'Delete the user',
      tags: ['Authentication', 'Users management'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/account_types',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  accounttypes: v.array(AccountTypeSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'accounttypes',
        },
      },
      summary: 'Get account types',
      tags: ['Banks'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/account_types/:id_account_type',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTypeSchema) } },
          description: 'Successful GET on AccountType resource',
        },
      },
      summary: 'Get an account type',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_account_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/accounts/:id_account/categories',
    describeRoute({
      description: "Ressource to get categories for the user's transactions<br><br>",
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Get the category',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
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
  .get(
    '/users/:id_user/accounts/:id_account/transactionsclusters',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  transactionsclusters: v.array(TransactionsClusterSchema),
                }),
              ),
            },
          },
          description: 'transactionsclusters',
        },
      },
      summary: 'Get clustered transactions',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/accounts/:id_account/transactionsclusters',
    describeRoute({
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful POST on TransactionsCluster resource',
        },
      },
      summary: 'Create clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    describeRoute({
      description:
        'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful PUT on TransactionsCluster resource',
        },
      },
      summary: 'Edit a clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful DELETE on TransactionsCluster resource',
        },
      },
      summary: 'Delete a clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/alerts',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  alerts: v.array(AlertSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'alerts',
        },
      },
      summary: 'Get alerts',
      tags: ['Banks'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/categories',
    describeRoute({
      description: "Ressource to get categories for the user's transactions<br><br>",
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Get the category',
      tags: ['Banks'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/categories/full',
    describeRoute({
      description: 'Ressource to get categories<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  categorys: v.array(CategorySchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'categorys',
        },
      },
      summary: 'Get the category',
      tags: ['Banks'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/categories/full',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategorySchema) } },
          description: 'Successful POST on Category resource',
        },
      },
      summary: 'Create a new transaction category',
      tags: ['Banks'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          accountant_account: v.pipe(v.string(), v.description('Accountant account number.')),
          color: v.pipe(v.string(), v.description('Color of the category.')),
          id_parent_category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('ID of the parent category.'),
          ),
          id_parent_category_in_menu: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('ID of the parent category to be displayed.'),
          ),
          income: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Is an income category. If null, this is both an income and an expense category.',
            ),
          ),
          name: v.pipe(v.string(), v.description('Name of the category.')),
          refundable: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('This category accepts opposite sign of transactions.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/categories/full/:id_full',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategorySchema) } },
          description: 'Successful PUT on Category resource',
        },
      },
      summary: 'Modify a user-created category',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_full: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          accountant_account: v.pipe(v.string(), v.description('Accountant account number.')),
          hide: v.pipe(
            v.string(),
            v.description('Hide (but not delete) a category. Must be 0, 1 or toggle.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/categories/full/:id_full',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategorySchema) } },
          description: 'Successful DELETE on Category resource',
        },
      },
      summary: 'Delete a user-created transaction category',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_full: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/config',
    describeRoute({
      description: '<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.looseObject({}),
                  v.check((input) => ['biapi.last_push'].every((key) => key in input)),
                ),
              ),
            },
            'biapi.last_push': { examples: { response: { value: '2016-12-18T12:31:15' } } },
          },
          description: '',
        },
      },
      summary: 'Get configuration of a user.',
      tags: ['Users management'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/config',
    describeRoute({
      description: '',
      responses: { '200': { description: 'standard HTTP response' } },
      summary:
        "Change configuration of a user. modifications on keys prefixed by 'biapi.' (except callback_url) are ignored",
      tags: ['Users management'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/config',
    describeRoute({
      description: '- keys (string): list of coma separated keys to be deleted.<br><br>',
      responses: { '200': { description: 'standard HTTP response' } },
      summary:
        "Delete the given user configurations. deletions on keys prefixed by 'biapi.' (except callback_url) are ignored",
      tags: ['Users management'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  connections: v.array(ConnectionSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'connections',
        },
      },
      summary: 'Get connections',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/connections',
    describeRoute({
      description:
        'Create a new connection to a given bank or provider. You have to give all needed parameters (use /banks/ID/fields or /providers/ID/fields to get them).<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
          description: 'Successful POST on Connection resource',
        },
      },
      summary: 'Add a new connection.',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ source: v.string(), expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          connector_uuid: v.pipe(
            v.string(),
            v.description('optional uuid of the connector (replaces id_connector)'),
          ),
          id_connector: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('ID of the connector'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
          description: 'Successful DELETE on Connection resource',
        },
      },
      summary: 'Delete all connections',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/connections/:id_connection',
    describeRoute({
      description:
        'We suggest to pass parameter expand=accounts[transactions] to get all *new* and *updated* transactions.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
          description: 'Successful PUT on Connection resource',
        },
      },
      summary: 'Force synchronisation of a connection.',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          last_update: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          background: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          psu_requested: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expand: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/connections/:id_connection',
    describeRoute({
      description:
        'Give new parameters to change on the configuration of this connection (for example "password").<br><br>It tests connection to website, and if it fails, a 400 response is given with the error code "wrongpass" or "websiteUnavailable".<br><br>You can also supply meta-parameters on connection, like \'active\' or \'expire\'.<br><br>It\'s possible to execute the update/synchronization in the background with a query parameter. If done in background this endpoint will respond with data that is not yet updated. To obtain updated data, polling is required as the the data will be filled in the background.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
          description: 'Successful POST on Connection resource',
        },
      },
      summary: 'Update a connection.',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          background: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          psu_requested: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          refresh_psd2_auth: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expand: v.string(),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          active: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Set if the connection synchronization is active'),
          ),
          decoupled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Try to update a connection with the decoupled error'),
          ),
          expire: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Set expiration of the connection to this date'),
          ),
          login: v.pipe(v.string(), v.description('Set login to this new login')),
          password: v.pipe(v.string(), v.description('Set password to this new password')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection',
    describeRoute({
      description:
        'This endpoint deletes a connection and all related accounts and transactions.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
          description: 'Successful DELETE on Connection resource',
        },
      },
      summary: 'Delete a connection.',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  accounts: v.array(AccountSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'accounts',
        },
      },
      summary: 'Get accounts list.',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful PUT on Account resource',
        },
      },
      summary: 'Update many accounts at once',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/connections/:id_connection/accounts',
    describeRoute({
      description: 'This endpoint creates an account related to a connection or not.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful POST on Account resource',
        },
      },
      summary: 'Create an account',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.object({
        balance: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('balance of account'),
          ),
        ),
        iban: v.optional(v.pipe(v.string(), v.description('IBAN of account'))),
        id_connection: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('the connection to attach to the account'),
          ),
        ),
        id_currency: v.optional(
          v.pipe(v.string(), v.description("the currency of the account (default: 'EUR')")),
        ),
        name: v.pipe(v.string(), v.description('name of account')),
        number: v.optional(v.pipe(v.string(), v.description('number of account'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful DELETE on Account resource',
        },
      },
      summary: 'Delete all accounts',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account',
    describeRoute({
      description: 'It updates a specific account<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful PUT on Account resource',
        },
      },
      summary: 'Update an account',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          balance: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Balance of the account'),
          ),
          bookmarked: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If the account is bookmarked'),
          ),
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If the account is disabled (not synchronized)'),
          ),
          display: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If the account is displayed'),
          ),
          iban: v.pipe(v.string(), v.description('IBAN of the account')),
          name: v.pipe(v.string(), v.description('Label of the account')),
          usage: v.pipe(v.string(), v.description('Usage of the account : PRIV, ORGA or ASSO')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account',
    describeRoute({
      description: 'It deletes a specific account.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful DELETE on Account resource',
        },
      },
      summary: 'Delete an account.',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/categories',
    describeRoute({
      description: "Ressource to get categories for the user's transactions<br><br>",
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Get the category',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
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
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/delta',
    describeRoute({
      description:
        'Get account delta between sums of transactions and difference of account balance for the given period.<br><br>',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Get deltas of accounts',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          min_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          max_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          period: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/logs',
    describeRoute({
      description:
        'Get logs of account. By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  accountlogs: v.array(AccountLogSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'accountlogs',
        },
      },
      summary: 'Get accounts logs.',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          min_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          max_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expand: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/sources',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  sources: v.array(ConnectionSourceSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'sources',
        },
      },
      summary: 'Get account sources',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    describeRoute({
      description:
        'Get list of transactions.<br><br>By default, it selects transactions for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  transactions: v.array(TransactionSchema),
                }),
              ),
            },
          },
          description: 'transactions',
        },
      },
      summary: 'Get transactions',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          min_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          max_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          income: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          last_update: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          wording: v.string(),
          min_value: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          max_value: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          search: v.string(),
          value: v.string(),
          id_category: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          expand: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    describeRoute({
      description:
        'Create transactions for the supplied account or the account whose id is given with form parameters. It requires an array of transaction dictionaries.<br><br><br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Successful POST on Transaction resource',
        },
      },
      summary: 'Create transactions',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.object({
        active: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              '1 if the transaction should be taken into account by pfm services (default: 1)',
            ),
          ),
        ),
        coming: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('1 if the transaction has already been debited (default: 0)'),
          ),
        ),
        date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('date of the transaction'),
        ),
        date_scraped: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'date on which the transaction has been found for the first time. YYYY-MM-DD HH:MM:SS(default: now)',
            ),
          ),
        ),
        id_account: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'account of the transaction. If not supplied, it has to be given in the route',
            ),
          ),
        ),
        original_wording: v.pipe(v.string(), v.description('label of the transaction')),
        rdate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('realisation date of the transaction (default: value of date)'),
          ),
        ),
        state: v.optional(
          v.pipe(v.string(), v.description('nature of the transaction (default: new)')),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description('type of the transaction (default: unknown)')),
        ),
        value: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('vallue of the transaction'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Successful DELETE on Transaction resource',
        },
      },
      summary: 'Delete transactions',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Successful PUT on Transaction resource',
        },
      },
      summary: 'Edit a transaction meta-data',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          active: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "if false, transaction isn't considered in analyzisis endpoints (like /balances)",
            ),
          ),
          application_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('change application date of the transaction'),
          ),
          comment: v.pipe(v.string(), v.description('change comment')),
          id_category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('ID of the associated category'),
          ),
          wording: v.pipe(v.string(), v.description('user rewording of the transaction')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  transactioninformations: v.array(TransactionInformationSchema),
                }),
              ),
            },
          },
          description: 'transactioninformations',
        },
      },
      summary: 'List all arbitrary key-value pairs on a transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionInformationSchema) } },
          description: 'Successful PUT on TransactionInformation resource',
        },
      },
      summary: 'Add or edit transaction arbitrary key-value pairs',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionInformationSchema) } },
          description: 'Successful DELETE on TransactionInformation resource',
        },
      },
      summary: 'Delete all arbitrary key-value pairs of a transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations/:id_information',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionInformationSchema) } },
          description: 'Successful GET on TransactionInformation resource',
        },
      },
      summary: 'Get a particular arbitrary key-value pair on a transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_information: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations/:id_information',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionInformationSchema) } },
          description: 'Successful DELETE on TransactionInformation resource',
        },
      },
      summary: 'Delete a particular key-value pair on a transaction.',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transaction: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_information: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  transactionsclusters: v.array(TransactionsClusterSchema),
                }),
              ),
            },
          },
          description: 'transactionsclusters',
        },
      },
      summary: 'Get clustered transactions',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters',
    describeRoute({
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful POST on TransactionsCluster resource',
        },
      },
      summary: 'Create clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    describeRoute({
      description:
        'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful PUT on TransactionsCluster resource',
        },
      },
      summary: 'Edit a clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful DELETE on TransactionsCluster resource',
        },
      },
      summary: 'Delete a clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/informations',
    describeRoute({
      description: '<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  connections: v.array(ConnectionSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
            compagny: { examples: { response: { value: { '...': '...', name: 'Roundcore' } } } },
            owner: {
              examples: { response: { value: { '...': '...', name: 'Monsieur Honoré Émile' } } },
            },
          },
          description: 'connections',
        },
      },
      summary: 'Get connection additionnal informations',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/logs',
    describeRoute({
      description: 'Get logs about connections.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  connectionlogs: v.array(ConnectionLogSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'connectionlogs',
        },
      },
      summary: 'Get connection logs',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          min_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          max_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          period: v.string(),
          id_user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_connection: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_connector: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          connector_uuid: v.string(),
          error: v.string(),
          id_source: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          expand: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/sources',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  sources: v.array(ConnectionSourceSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'sources',
        },
      },
      summary: 'Get connection sources',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    describeRoute({
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSourceSchema) } },
          description: 'Successful PUT on ConnectionSource resource',
        },
      },
      summary: 'Update connection source',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          background: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expand: v.string(),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('to enable or disable connector source'),
          ),
          force: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("whether to force the synchronization on the source if it's in error"),
          ),
          synchronize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("whether to force a synchronization on the source if it's not disabled"),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    describeRoute({
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSourceSchema) } },
          description: 'Successful POST on ConnectionSource resource',
        },
      },
      summary: '"',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          background: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expand: v.string(),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('to enable or disable connector source'),
          ),
          synchronize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("whether to force a synchronization on the source if it's not disabled"),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    describeRoute({
      description:
        'This will make it so the specified source will not be synchronized anymore.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSourceSchema) } },
          description: 'Successful DELETE on ConnectionSource resource',
        },
      },
      summary: 'Disable a connection source',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/connections/:id_connection/transactionsclusters',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  transactionsclusters: v.array(TransactionsClusterSchema),
                }),
              ),
            },
          },
          description: 'transactionsclusters',
        },
      },
      summary: 'Get clustered transactions',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/connections/:id_connection/transactionsclusters',
    describeRoute({
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful POST on TransactionsCluster resource',
        },
      },
      summary: 'Create clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/connections/:id_connection/transactionsclusters/:id_transactionscluster',
    describeRoute({
      description:
        'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful PUT on TransactionsCluster resource',
        },
      },
      summary: 'Edit a clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/transactionsclusters/:id_transactionscluster',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful DELETE on TransactionsCluster resource',
        },
      },
      summary: 'Delete a clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_connection: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/forecast',
    describeRoute({
      description: '',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Get forecast',
      tags: ['Banks', 'PFM'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/logs',
    describeRoute({
      description: 'Get logs about connections.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  connectionlogs: v.array(ConnectionLogSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'connectionlogs',
        },
      },
      summary: 'Get connection logs',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          min_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          max_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          period: v.string(),
          id_user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_connection: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_connector: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          connector_uuid: v.string(),
          error: v.string(),
          id_source: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          id_max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          expand: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/profiles',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  profiles: v.array(ProfileSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'profiles',
        },
      },
      summary: 'Get profiles',
      tags: ['Users management', 'PFM'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/profiles/main',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileSchema) } },
          description: 'Successful GET on Profile resource',
        },
      },
      summary: 'Get the main profile',
      tags: ['Users management', 'PFM'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/profiles/:id_profile',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileSchema) } },
          description: 'Successful GET on Profile resource',
        },
      },
      summary: 'Get a profile',
      tags: ['Users management', 'PFM'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_profile: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/token',
    describeRoute({
      description: 'Create an access_token for this user and get it.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.looseObject({}),
                  v.check((input) => ['token'].every((key) => key in input)),
                ),
              ),
            },
            token: {
              examples: {
                response: {
                  value:
                    'A37mwXNCblbWX0LrvpRq60sZ6NBft/t5tsHhADie56/TJscwSi8NSjVmUIf6iLqpDwPe6lyFXM3z7E/zKf9eRHUWzx4QryEgmCtwZ0XgQb9SE+HwaenwqwTuv1gHZD+n',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Create a token',
      tags: ['Users management', 'Authentication'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator(
      'form',
      v.object({ application: v.pipe(v.string(), v.description('application name')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id_user/transactionsclusters',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  transactionsclusters: v.array(TransactionsClusterSchema),
                }),
              ),
            },
          },
          description: 'transactionsclusters',
        },
      },
      summary: 'Get clustered transactions',
      tags: ['Banks'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id_user/transactionsclusters',
    describeRoute({
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful POST on TransactionsCluster resource',
        },
      },
      summary: 'Create clustered transaction',
      tags: ['Banks'],
    }),
    validator('param', v.object({ id_user: v.string() })),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id_user/transactionsclusters/:id_transactionscluster',
    describeRoute({
      description:
        'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful PUT on TransactionsCluster resource',
        },
      },
      summary: 'Edit a clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id_user/transactionsclusters/:id_transactionscluster',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsClusterSchema) } },
          description: 'Successful DELETE on TransactionsCluster resource',
        },
      },
      summary: 'Delete a clustered transaction',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_user: v.string(),
        id_transactionscluster: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
