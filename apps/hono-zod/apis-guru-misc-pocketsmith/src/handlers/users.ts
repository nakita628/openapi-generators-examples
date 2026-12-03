import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ roll_up: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/budget_summary',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ start_date: z.string(), end_date: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/forecast_cache',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
