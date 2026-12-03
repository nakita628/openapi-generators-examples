import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        always_show_base_currency: z
          .boolean()
          .meta({
            description:
              'Whether the user wishes to have all monetary values converted to their base currency.',
            examples: [true],
          })
          .exactOptional(),
        base_currency_code: z
          .string()
          .meta({ description: 'A new base currency code for the user.', examples: ['nzd'] })
          .exactOptional(),
        beta_user: z
          .boolean()
          .meta({
            description: 'Whether the user is a beta user, and wishes to try out new features.',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'A new email address for the user.', examples: ['foo@bar.com'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A new name for the user.', examples: ['John Appleseed'] })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'A new time zone for the user.', examples: ['Auckland'] })
          .exactOptional(),
        week_start_day: z
          .int()
          .meta({
            description:
              'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
            examples: [1],
          })
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(AccountSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/json': { schema: resolver(z.array(AccountSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        accounts: z
          .array(AccountSchema)
          .meta({ description: 'List the account objects in their new display order.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        currency_code: z
          .string()
          .meta({ description: 'A currency code for the account.', examples: ['NZD'] }),
        institution_id: z
          .int()
          .meta({
            description: 'The ID of the institution to create this account in.',
            examples: [42],
          }),
        title: z.string().meta({ description: 'A title for the account.', examples: ['Foo'] }),
        type: z
          .enum([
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
          ])
          .meta({ description: 'The type of the account.', examples: ['bank'] }),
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
          content: { 'application/json': { schema: resolver(z.array(AttachmentSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        unassigned: z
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        file_data: z
          .base64()
          .meta({
            description:
              'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
          })
          .exactOptional(),
        file_name: z
          .string()
          .meta({ description: 'The file name of the attachment.', examples: ['taxi.png'] })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
            examples: ['Invoice for taxi'],
          })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(BudgetAnalysisPackageSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'List budget for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ roll_up: z.stringbool().exactOptional() })),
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
            'application/json': { schema: resolver(z.array(BudgetAnalysisPackageSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        period: z.enum(['weeks', 'months', 'years', 'event']),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        start_date: z.string(),
        end_date: z.string(),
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
          content: { 'application/json': { schema: resolver(z.array(CategorySchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        colour: z
          .string()
          .meta({ description: 'A CSS-style hex colour for the category.', examples: ['#e0e7ff'] })
          .exactOptional(),
        is_bill: z
          .boolean()
          .meta({ description: 'Set the category as a bill category.', examples: [true] })
          .exactOptional(),
        is_transfer: z
          .boolean()
          .meta({ description: 'Set the category as a transfer category.', examples: [false] })
          .exactOptional(),
        parent_id: z
          .int()
          .meta({
            description: 'The unique identifier of a category to be the parent of this category.',
            examples: [42],
          })
          .exactOptional(),
        refund_behaviour: z
          .enum(['debits_are_deductions', 'credits_are_refunds'])
          .nullable()
          .meta({
            description: 'Set the refund behaviour of the category.',
            examples: ['credits_are_refunds'],
          })
          .exactOptional(),
        roll_up: z
          .boolean()
          .meta({
            description: 'Set the category to be rolled up into its parent category.',
            examples: [false],
          })
          .exactOptional(),
        title: z.string().meta({ description: 'A title for the category.', examples: ['Food'] }),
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
          content: { 'application/json': { schema: resolver(z.array(CategoryRuleSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/json': { schema: resolver(z.array(EventSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ start_date: z.string(), end_date: z.string() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/json': { schema: resolver(z.array(InstitutionSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        currency_code: z
          .string()
          .meta({ description: 'A currency code for the institution.', examples: ['NZD'] }),
        title: z
          .string()
          .meta({ description: 'A title for the institution.', examples: ['Bank of Foo'] }),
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
              schema: resolver(z.array(z.string())),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/json': { schema: resolver(z.array(SavedSearchSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/json': { schema: resolver(z.array(TransactionAccountSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/json': { schema: resolver(z.array(TransactionSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        updated_since: z.string().exactOptional(),
        uncategorised: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['debit', 'credit']).exactOptional(),
        needs_review: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        page: z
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
    '/users/:id/trend_analysis',
    describeRoute({
      description:
        'Get an income and/or expense budget analysis for the given date range and period across any number of categories and scenarios. Akin to the Trends page in PocketSmith.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(BudgetAnalysisPackageSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        period: z.enum(['weeks', 'months', 'years', 'event']),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        start_date: z.string(),
        end_date: z.string(),
        categories: z.string(),
        scenarios: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
