import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(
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
      v.object({
        id: v.pipe(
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
      'json',
      v.partial(
        v.object({
          always_show_base_currency: v.pipe(
            v.boolean(),
            v.description(
              'Whether the user wishes to have all monetary values converted to their base currency.',
            ),
            v.metadata({ examples: [true] }),
          ),
          base_currency_code: v.pipe(
            v.string(),
            v.description('A new base currency code for the user.'),
            v.metadata({ examples: ['nzd'] }),
          ),
          beta_user: v.pipe(
            v.boolean(),
            v.description('Whether the user is a beta user, and wishes to try out new features.'),
            v.metadata({ examples: [true] }),
          ),
          email: v.pipe(
            v.string(),
            v.description('A new email address for the user.'),
            v.metadata({ examples: ['foo@bar.com'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('A new name for the user.'),
            v.metadata({ examples: ['John Appleseed'] }),
          ),
          time_zone: v.pipe(
            v.string(),
            v.description('A new time zone for the user.'),
            v.metadata({ examples: ['Auckland'] }),
          ),
          week_start_day: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/accounts',
    describeRoute({
      description: 'Lists all accounts belonging to the user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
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
      v.object({
        id: v.pipe(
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
  .put(
    '/users/:id/accounts',
    describeRoute({
      description:
        'Updates the display order of accounts belonging to the user, by accepting an array of accounts in their new display order.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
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
      v.object({
        id: v.pipe(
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
      'json',
      v.object({
        accounts: v.pipe(
          v.array(AccountSchema),
          v.description('List the account objects in their new display order.'),
        ),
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
      v.object({
        id: v.pipe(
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
      'json',
      v.object({
        currency_code: v.pipe(
          v.string(),
          v.description('A currency code for the account.'),
          v.metadata({ examples: ['NZD'] }),
        ),
        institution_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the institution to create this account in.'),
          v.metadata({ examples: [42] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('A title for the account.'),
          v.metadata({ examples: ['Foo'] }),
        ),
        type: v.pipe(
          v.picklist([
            'bank',
            'credits',
            'cash',
            'loans',
            'mortgage',
            'stocks',
            'vehicle',
            'property',
            'insurance',
            'other_asset',
            'other_liability',
          ]),
          v.description('The type of the account.'),
          v.metadata({ examples: ['bank'] }),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(AttachmentSchema)) } },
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
      v.object({
        id: v.pipe(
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
          unassigned: v.pipe(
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
      v.object({
        id: v.pipe(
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
      'json',
      v.partial(
        v.object({
          file_data: v.pipe(
            v.pipe(v.string(), v.base64()),
            v.description(
              'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
            ),
          ),
          file_name: v.pipe(
            v.string(),
            v.description('The file name of the attachment.'),
            v.metadata({ examples: ['taxi.png'] }),
          ),
          title: v.pipe(
            v.string(),
            v.description(
              'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
            ),
            v.metadata({ examples: ['Invoice for taxi'] }),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(BudgetAnalysisPackageSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'List budget for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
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
          roll_up: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(BudgetAnalysisPackageSchema)) },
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
      v.object({
        id: v.pipe(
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
      v.object({
        period: v.picklist(['weeks', 'months', 'years', 'event']),
        interval: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        start_date: v.string(),
        end_date: v.string(),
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
          content: { 'application/json': { schema: resolver(v.array(CategorySchema)) } },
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
      v.object({
        id: v.pipe(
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
      v.object({
        id: v.pipe(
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
      'json',
      v.object({
        colour: v.optional(
          v.pipe(
            v.string(),
            v.description('A CSS-style hex colour for the category.'),
            v.metadata({ examples: ['#e0e7ff'] }),
          ),
        ),
        is_bill: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set the category as a bill category.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_transfer: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set the category as a transfer category.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a category to be the parent of this category.'),
            v.metadata({ examples: [42] }),
          ),
        ),
        refund_behaviour: v.optional(
          v.pipe(
            v.nullable(v.picklist(['debits_are_deductions', 'credits_are_refunds'])),
            v.description('Set the refund behaviour of the category.'),
            v.metadata({ examples: ['credits_are_refunds'] }),
          ),
        ),
        roll_up: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set the category to be rolled up into its parent category.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description('A title for the category.'),
          v.metadata({ examples: ['Food'] }),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(CategoryRuleSchema)) } },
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
      v.object({
        id: v.pipe(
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
    '/users/:id/events',
    describeRoute({
      description: 'Lists events belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(EventSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ start_date: v.string(), end_date: v.string() })),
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
      v.object({
        id: v.pipe(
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
    '/users/:id/institutions',
    describeRoute({
      description: 'Lists all the institutions belonging to the user.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(InstitutionSchema)) } },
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
      v.object({
        id: v.pipe(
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
      v.object({
        id: v.pipe(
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
      'json',
      v.object({
        currency_code: v.pipe(
          v.string(),
          v.description('A currency code for the institution.'),
          v.metadata({ examples: ['NZD'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('A title for the institution.'),
          v.metadata({ examples: ['Bank of Foo'] }),
        ),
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
              schema: resolver(v.array(v.string())),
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
      v.object({
        id: v.pipe(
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
    '/users/:id/saved_searches',
    describeRoute({
      description: 'Lists saved searches belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SavedSearchSchema)) } },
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
      v.object({
        id: v.pipe(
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
    '/users/:id/transaction_accounts',
    describeRoute({
      description: 'List all transaction accounts belonging to a user.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TransactionAccountSchema)) } },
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
      v.object({
        id: v.pipe(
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
    '/users/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to a user by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TransactionSchema)) } },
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
      v.object({
        id: v.pipe(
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
          start_date: v.string(),
          end_date: v.string(),
          updated_since: v.string(),
          uncategorised: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist(['debit', 'credit']),
          needs_review: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          page: v.pipe(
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
    '/users/:id/trend_analysis',
    describeRoute({
      description:
        'Get an income and/or expense budget analysis for the given date range and period across any number of categories and scenarios. Akin to the Trends page in PocketSmith.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(BudgetAnalysisPackageSchema)) },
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
      v.object({
        id: v.pipe(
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
      v.object({
        period: v.picklist(['weeks', 'months', 'years', 'event']),
        interval: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        start_date: v.string(),
        end_date: v.string(),
        categories: v.string(),
        scenarios: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
