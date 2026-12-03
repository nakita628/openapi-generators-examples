import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        'amount?': type('number').describe('A new amount for the transaction.'),
        'category_id?': type('number.integer').describe(
          'The unique identifier of a new category for the transaction.',
        ),
        'cheque_number?': type('string').describe('A new cheque number for the transaction.'),
        'date?': type('string').describe('A new date for the transaction.'),
        'is_transfer?': type('boolean').describe('Whether the transaction is a transfer or not.'),
        'labels?': type('string').describe(
          'A new comma-separated set of labels for the transaction.',
        ),
        'memo?': type('string').describe('A new memo for the transaction.'),
        'needs_review?': type('boolean').describe(
          'Whether the transaction needs to be reviewed or not.',
        ),
        'note?': type('string').describe('A new note for the transaction.'),
        'payee?': type('string').describe('A new payee for the transaction.'),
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
    '/transactions/:id/attachments',
    describeRoute({
      description: 'Lists attachments belonging to a transaction by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AttachmentSchema).array()) } },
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
        'attachment_id?': type('number.integer').describe(
          'The unique identifier of the attachment.',
        ),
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
      type({
        transaction_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
