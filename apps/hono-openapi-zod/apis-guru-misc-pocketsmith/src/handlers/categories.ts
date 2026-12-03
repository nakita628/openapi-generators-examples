import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CategorySchema,
  CategoryRuleSchema,
  TransactionSchema,
  _400Response,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:id',
    describeRoute({
      description: 'Gets a particular category by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategorySchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get category',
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
  .put(
    '/categories/:id',
    describeRoute({
      description: 'Updates a category by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategorySchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update category',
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
          .meta({
            description: 'A new CSS-style hex colour for the category.',
            examples: ['#e0e7ff'],
          })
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
            description:
              'The unique identifier of a parent category for the category, making this category a child of that category.',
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
        title: z
          .string()
          .meta({ description: 'A new title for the category.', examples: ['Food'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:id',
    describeRoute({
      description:
        'Deletes a particular category by its ID. This will delete all budgets within the category, and uncategorize all transactions assigned to the category.',
      responses: { '204': { description: 'Success' }, '403': _403Response, '404': _404Response },
      summary: 'Delete category',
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
    '/categories/:id/category_rules',
    describeRoute({
      description: 'Creates a rule to allocate a category to transactions.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategoryRuleSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create category rule in category',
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
    validator(
      'json',
      z
        .looseObject({
          apply_to_all: z
            .boolean()
            .meta({
              description: 'Apply the created category rule to all transactions.',
              examples: [false],
            })
            .exactOptional(),
          apply_to_uncategorised: z
            .boolean()
            .meta({
              description: 'Apply the created category rule to all uncategorised transactions.',
              examples: [true],
            })
            .exactOptional(),
          payee_matches: z
            .string()
            .meta({
              description: 'The keyword/s to match the transaction payees.',
              examples: ['Countdown'],
            }),
        })
        .refine((val) => ['category_id'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to one or more categories by their IDs.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TransactionSchema)) } },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List transactions in categories',
      tags: ['Transactions'],
    }),
    validator('param', z.object({ id: z.string() })),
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
