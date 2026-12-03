import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountSchema,
  TransactionSchema,
  _400Response,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:id',
    describeRoute({
      description: 'Gets an account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get account',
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
    '/accounts/:id',
    describeRoute({
      description: 'Updates and returns an account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update account',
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
        'currency_code?': type('string').describe('A new currency code for the account.'),
        'is_net_worth?': type('boolean').describe('Whether the account is a net worth account.'),
        'title?': type('string').describe('A new title for the account.'),
        'type?': type(
          "'bank' | 'credits' | 'cash' | 'loans' | 'mortgage' | 'stocks' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
        ).describe('The type of the account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id',
    describeRoute({
      description:
        'Deletes an account and all its data by ID, optionally merge scenarios into another account.',
      responses: {
        '204': { description: 'Success' },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Delete account',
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
  .get(
    '/accounts/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to an account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TransactionSchema).array()) } },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List transactions in account',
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
