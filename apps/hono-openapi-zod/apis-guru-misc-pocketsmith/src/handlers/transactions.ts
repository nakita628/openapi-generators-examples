import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AttachmentSchema,
  TransactionSchema,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions/:id',
    describeRoute({
      description: 'Gets a transaction by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get a transaction',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/:id',
    describeRoute({
      description: 'Updates a transaction by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update a transaction',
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
      'json',
      z.object({
        amount: z
          .number()
          .meta({ description: 'A new amount for the transaction.', examples: [225] })
          .exactOptional(),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of a new category for the transaction.',
            examples: [42],
          })
          .exactOptional(),
        cheque_number: z
          .string()
          .meta({
            description: 'A new cheque number for the transaction.',
            examples: ['503113643691'],
          })
          .exactOptional(),
        date: z
          .string()
          .meta({ description: 'A new date for the transaction.', examples: ['2018-02-27'] })
          .exactOptional(),
        is_transfer: z
          .boolean()
          .meta({ description: 'Whether the transaction is a transfer or not.', examples: [false] })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description: 'A new comma-separated set of labels for the transaction.',
            examples: ['foo,bar,baz'],
          })
          .exactOptional(),
        memo: z
          .string()
          .meta({ description: 'A new memo for the transaction.', examples: ['Rent'] })
          .exactOptional(),
        needs_review: z
          .boolean()
          .meta({
            description: 'Whether the transaction needs to be reviewed or not.',
            examples: [false],
          })
          .exactOptional(),
        note: z.string().meta({ description: 'A new note for the transaction.' }).exactOptional(),
        payee: z
          .string()
          .meta({ description: 'A new payee for the transaction.', examples: ['Bill'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:id',
    describeRoute({
      description: 'Deletes a transaction and all its data by ID.',
      responses: { '204': { description: 'Success' }, '403': _403Response, '404': _404Response },
      summary: 'Delete transaction',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:id/attachments',
    describeRoute({
      description: 'Lists attachments belonging to a transaction by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AttachmentSchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List attachments in transaction',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:id/attachments',
    describeRoute({
      description: 'Assigns an attachment to the transaction by their ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Assigns attachment to transaction',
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
        attachment_id: z
          .int()
          .meta({ description: 'The unique identifier of the attachment.', examples: [1438154] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transaction_id/attachments/:attachment_id',
    describeRoute({
      description:
        'Unassigns a particular attachment by its ID from the transaction ID. This does not delete the attachment, it only removes its association from the transaction.',
      responses: { '204': { description: 'Success' }, '403': _403Response, '404': _404Response },
      summary: 'Unassigns attachment in transaction',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      z.object({
        transaction_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attachment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
