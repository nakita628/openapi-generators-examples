import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  users: z.array(UserSchema),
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
    validator(
      'query',
      z.object({ search: z.string().exactOptional(), expand: z.string().exactOptional() }),
    ),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  accounttypes: z.array(AccountTypeSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_account_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  transactionsclusters: z.array(TransactionsClusterSchema),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  alerts: z.array(AlertSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('param', z.object({ id_user: z.string() })),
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
                z.object({
                  categorys: z.array(CategorySchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        accountant_account: z
          .string()
          .meta({ description: 'Accountant account number.' })
          .exactOptional(),
        color: z.string().meta({ description: 'Color of the category.' }).exactOptional(),
        id_parent_category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'ID of the parent category.' })
          .exactOptional(),
        id_parent_category_in_menu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'ID of the parent category to be displayed.' })
          .exactOptional(),
        income: z
          .stringbool()
          .meta({
            description:
              'Is an income category. If null, this is both an income and an expense category.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the category.' }).exactOptional(),
        refundable: z
          .stringbool()
          .meta({ description: 'This category accepts opposite sign of transactions.' })
          .exactOptional(),
      }),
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
      z.object({
        id_user: z.string(),
        id_full: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        accountant_account: z
          .string()
          .meta({ description: 'Accountant account number.' })
          .exactOptional(),
        hide: z
          .string()
          .meta({ description: 'Hide (but not delete) a category. Must be 0, 1 or toggle.' })
          .exactOptional(),
      }),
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
      z.object({
        id_user: z.string(),
        id_full: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.looseObject({}).refine((val) => ['biapi.last_push'].every((key) => key in val)),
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
    validator('param', z.object({ id_user: z.string() })),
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
    validator('param', z.object({ id_user: z.string() })),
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
    validator('param', z.object({ id_user: z.string() })),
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
                z.object({
                  connections: z.array(ConnectionSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('param', z.object({ id_user: z.string() })),
    validator(
      'query',
      z.object({ source: z.string().exactOptional(), expand: z.string().exactOptional() }),
    ),
    validator(
      'form',
      z.object({
        connector_uuid: z
          .string()
          .meta({ description: 'optional uuid of the connector (replaces id_connector)' })
          .exactOptional(),
        id_connector: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'ID of the connector' })
          .exactOptional(),
      }),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        last_update: z.iso.datetime({ offset: true }).exactOptional(),
        background: z.stringbool().exactOptional(),
        psu_requested: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
      }),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        background: z.stringbool().exactOptional(),
        psu_requested: z.stringbool().exactOptional(),
        refresh_psd2_auth: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({ description: 'Set if the connection synchronization is active' })
          .exactOptional(),
        decoupled: z
          .stringbool()
          .meta({ description: 'Try to update a connection with the decoupled error' })
          .exactOptional(),
        expire: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Set expiration of the connection to this date' })
          .exactOptional(),
        login: z.string().meta({ description: 'Set login to this new login' }).exactOptional(),
        password: z
          .string()
          .meta({ description: 'Set password to this new password' })
          .exactOptional(),
      }),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  accounts: z.array(AccountSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        balance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'balance of account' })
          .exactOptional(),
        iban: z.string().meta({ description: 'IBAN of account' }).exactOptional(),
        id_connection: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'the connection to attach to the account' })
          .exactOptional(),
        id_currency: z
          .string()
          .meta({ description: "the currency of the account (default: 'EUR')" })
          .exactOptional(),
        name: z.string().meta({ description: 'name of account' }),
        number: z.string().meta({ description: 'number of account' }).exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        balance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Balance of the account' })
          .exactOptional(),
        bookmarked: z
          .stringbool()
          .meta({ description: 'If the account is bookmarked' })
          .exactOptional(),
        disabled: z
          .stringbool()
          .meta({ description: 'If the account is disabled (not synchronized)' })
          .exactOptional(),
        display: z
          .stringbool()
          .meta({ description: 'If the account is displayed' })
          .exactOptional(),
        iban: z.string().meta({ description: 'IBAN of the account' }).exactOptional(),
        name: z.string().meta({ description: 'Label of the account' }).exactOptional(),
        usage: z
          .string()
          .meta({ description: 'Usage of the account : PRIV, ORGA or ASSO' })
          .exactOptional(),
      }),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
      }),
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
                z.object({
                  accountlogs: z.array(AccountLogSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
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
                z.object({
                  sources: z.array(ConnectionSourceSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  transactions: z.array(TransactionSchema),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        income: z.stringbool().exactOptional(),
        deleted: z.stringbool().exactOptional(),
        all: z.stringbool().exactOptional(),
        last_update: z.iso.datetime({ offset: true }).exactOptional(),
        wording: z.string().exactOptional(),
        min_value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max_value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        value: z.string().exactOptional(),
        id_category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              '1 if the transaction should be taken into account by pfm services (default: 1)',
          })
          .exactOptional(),
        coming: z
          .stringbool()
          .meta({ description: '1 if the transaction has already been debited (default: 0)' })
          .exactOptional(),
        date: z.iso.date().meta({ description: 'date of the transaction' }),
        date_scraped: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'date on which the transaction has been found for the first time. YYYY-MM-DD HH:MM:SS(default: now)',
          })
          .exactOptional(),
        id_account: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'account of the transaction. If not supplied, it has to be given in the route',
          })
          .exactOptional(),
        original_wording: z.string().meta({ description: 'label of the transaction' }),
        rdate: z.iso
          .date()
          .meta({ description: 'realisation date of the transaction (default: value of date)' })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'nature of the transaction (default: new)' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'type of the transaction (default: unknown)' })
          .exactOptional(),
        value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'vallue of the transaction' }),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "if false, transaction isn't considered in analyzisis endpoints (like /balances)",
          })
          .exactOptional(),
        application_date: z.iso
          .date()
          .meta({ description: 'change application date of the transaction' })
          .exactOptional(),
        comment: z.string().meta({ description: 'change comment' }).exactOptional(),
        id_category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'ID of the associated category' })
          .exactOptional(),
        wording: z
          .string()
          .meta({ description: 'user rewording of the transaction' })
          .exactOptional(),
      }),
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
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  transactioninformations: z.array(TransactionInformationSchema),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_information: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transaction: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_information: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  transactionsclusters: z.array(TransactionsClusterSchema),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  connections: z.array(ConnectionSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  connectionlogs: z.array(ConnectionLogSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connection: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connector: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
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
                z.object({
                  sources: z.array(ConnectionSourceSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ background: z.stringbool().exactOptional(), expand: z.string().exactOptional() }),
    ),
    validator(
      'form',
      z.object({
        disabled: z
          .stringbool()
          .meta({ description: 'to enable or disable connector source' })
          .exactOptional(),
        force: z
          .stringbool()
          .meta({
            description: "whether to force the synchronization on the source if it's in error",
          })
          .exactOptional(),
        synchronize: z
          .stringbool()
          .meta({
            description: "whether to force a synchronization on the source if it's not disabled",
          })
          .exactOptional(),
      }),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ background: z.stringbool().exactOptional(), expand: z.string().exactOptional() }),
    ),
    validator(
      'form',
      z.object({
        disabled: z
          .stringbool()
          .meta({ description: 'to enable or disable connector source' })
          .exactOptional(),
        synchronize: z
          .stringbool()
          .meta({
            description: "whether to force a synchronization on the source if it's not disabled",
          })
          .exactOptional(),
      }),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  transactionsclusters: z.array(TransactionsClusterSchema),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('param', z.object({ id_user: z.string() })),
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
                z.object({
                  connectionlogs: z.array(ConnectionLogSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
    validator('param', z.object({ id_user: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connection: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connector: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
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
                z.object({
                  profiles: z.array(ProfileSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_profile: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.looseObject({}).refine((val) => ['token'].every((key) => key in val)),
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
    validator('param', z.object({ id_user: z.string() })),
    validator(
      'form',
      z.object({ application: z.string().meta({ description: 'application name' }) }),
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
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  transactionsclusters: z.array(TransactionsClusterSchema),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('param', z.object({ id_user: z.string() })),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_user: z.string(),
        id_transactionscluster: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
