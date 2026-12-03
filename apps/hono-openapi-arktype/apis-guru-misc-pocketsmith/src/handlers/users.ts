import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountSchema,
  AttachmentSchema,
  BudgetAnalysisPackageSchema,
  CategorySchema,
  CategoryRuleSchema,
  EventSchema,
  InstitutionSchema,
  SavedSearchSchema,
  TransactionSchema,
  TransactionAccountSchema,
  UserSchema,
  _400Response,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:id',
    describeRoute({
      description:
        'Gets a user by ID. You must be authorised as the target user in order to make this request.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get user',
      tags: ['Users'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    describeRoute({
      description:
        'Updates the user by their ID. You must be authorised as the target user in order to make this request.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update user',
      tags: ['Users'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'always_show_base_currency?': type('boolean').describe(
          'Whether the user wishes to have all monetary values converted to their base currency.',
        ),
        'base_currency_code?': type('string').describe('A new base currency code for the user.'),
        'beta_user?': type('boolean').describe(
          'Whether the user is a beta user, and wishes to try out new features.',
        ),
        'email?': type('string').describe('A new email address for the user.'),
        'name?': type('string').describe('A new name for the user.'),
        'time_zone?': type('string').describe('A new time zone for the user.'),
        'week_start_day?': type('number.integer').describe(
          'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/accounts',
    describeRoute({
      description: 'Lists all accounts belonging to the user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AccountSchema).array()) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List accounts in user',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/accounts',
    describeRoute({
      description:
        'Updates the display order of accounts belonging to the user, by accepting an array of accounts in their new display order.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AccountSchema).array()) } },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Update the display order of accounts in user',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        accounts: type(AccountSchema)
          .array()
          .describe('List the account objects in their new display order.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/accounts',
    describeRoute({
      description: 'Creates and returns an account belonging to the user by their ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create an account in user',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        currency_code: type('string').describe('A currency code for the account.'),
        institution_id: type('number.integer').describe(
          'The ID of the institution to create this account in.',
        ),
        title: type('string').describe('A title for the account.'),
        type: type(
          "'bank' | 'credits' | 'cash' | 'loans' | 'mortgage' | 'stocks' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
        ).describe('The type of the account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/attachments',
    describeRoute({
      description: 'Lists attachments belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AttachmentSchema).array()) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Lists attachments in user',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'unassigned?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/attachments',
    describeRoute({
      description: 'Creates an attachment belonging to the user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create attachment in user',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'file_data?': type('string.base64').describe(
          'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
        ),
        'file_name?': type('string').describe('The file name of the attachment.'),
        'title?': type('string').describe(
          'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/budget',
    describeRoute({
      description:
        "Lists the user's budget, consisting of one or more budget analysis packages, one per category. Akin to the list on the Budget page in PocketSmith.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BudgetAnalysisPackageSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'List budget for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/budget_summary',
    describeRoute({
      description:
        "Get the user's budget summary, containing an expense and income analysis for all categories (excluding transfer categories) for the given period and date range. Akin to the overall budget shown on the Budget page in PocketSmith.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BudgetAnalysisPackageSchema).array()) },
          },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get budget summary for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        period: "'weeks' | 'months' | 'years' | 'event'",
        interval: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        start_date: 'string',
        end_date: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/categories',
    describeRoute({
      description: 'Lists all categories belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CategorySchema).array()) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List categories in user',
      tags: ['Categories'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/categories',
    describeRoute({
      description: 'Creates a category belonging to the user by their ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CategorySchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create category in user',
      tags: ['Categories'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'colour?': type('string').describe('A CSS-style hex colour for the category.'),
        'is_bill?': type('boolean').describe('Set the category as a bill category.'),
        'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
        'parent_id?': type('number.integer').describe(
          'The unique identifier of a category to be the parent of this category.',
        ),
        'refund_behaviour?': type(
          "'debits_are_deductions' | 'credits_are_refunds' | null",
        ).describe('Set the refund behaviour of the category.'),
        'roll_up?': type('boolean').describe(
          'Set the category to be rolled up into its parent category.',
        ),
        title: type('string').describe('A title for the category.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/category_rules',
    describeRoute({
      description: 'Lists all category rules belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CategoryRuleSchema).array()) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List category rules in user',
      tags: ['Category Rules'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/events',
    describeRoute({
      description: 'Lists events belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(EventSchema).array()) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List events in user.',
      tags: ['Events'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ start_date: 'string', end_date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/forecast_cache',
    describeRoute({
      description: "Delete the user's cached forecast by recalculating the forecast.",
      responses: { '204': { description: 'Success' }, '403': _403Response, '404': _404Response },
      summary: 'Delete forecast cache for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/institutions',
    describeRoute({
      description: 'Lists all the institutions belonging to the user.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(InstitutionSchema).array()) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List institutions in user',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/institutions',
    describeRoute({
      description: 'Creates an institution belonging to a user.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InstitutionSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create institution in user',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        currency_code: type('string').describe('A currency code for the institution.'),
        title: type('string').describe('A title for the institution.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/labels',
    describeRoute({
      description: 'Lists labels belonging to a user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: ['craftbeer', 'bargains', 'gaming', 'Trip to Auckland'],
              schema: resolver(type('string[]')),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List labels in user',
      tags: ['Labels'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/saved_searches',
    describeRoute({
      description: 'Lists saved searches belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SavedSearchSchema).array()) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List saved searches in user',
      tags: ['Saved Searches'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/transaction_accounts',
    describeRoute({
      description: 'List all transaction accounts belonging to a user.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TransactionAccountSchema).array()) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List transaction accounts in user',
      tags: ['Transaction Accounts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TransactionSchema).array()) } },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List transactions in user',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'updated_since?': 'string',
        'uncategorised?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': "'debit' | 'credit'",
        'needs_review?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/trend_analysis',
    describeRoute({
      description:
        'Get an income and/or expense budget analysis for the given date range and period across any number of categories and scenarios. Akin to the Trends page in PocketSmith.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BudgetAnalysisPackageSchema).array()) },
          },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Get trend analysis for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        period: "'weeks' | 'months' | 'years' | 'event'",
        interval: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        start_date: 'string',
        end_date: 'string',
        categories: 'string',
        scenarios: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
