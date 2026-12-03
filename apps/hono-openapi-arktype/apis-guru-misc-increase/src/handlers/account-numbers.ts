import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountNumberSchema,
  AccountNumberListSchema,
  CreateAnAccountNumberParametersSchema,
  ErrorSchema,
  UpdateAnAccountNumberParametersSchema,
} from '../components'

export const accountNumbersHandler = new Hono()
  .get(
    '/account_numbers',
    describeRoute({
      operationId: 'list_account_numbers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountNumberListSchema) } },
          description: 'Account Number List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Account Numbers',
    }),
    validator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'status?': type("'active' | 'disabled' | 'canceled'").describe(
          'The status to retrieve Account Numbers for.',
        ),
        'account_id?': type('string').describe(
          'Filter Account Numbers to those belonging to the specified Account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_numbers',
    describeRoute({
      operationId: 'create_an_account_number',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountNumberSchema) } },
          description: 'Account Number',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an Account Number',
    }),
    validator('json', CreateAnAccountNumberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_numbers/:account_number_id',
    describeRoute({
      operationId: 'retrieve_an_account_number',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountNumberSchema) } },
          description: 'Account Number',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account Number',
    }),
    validator(
      'param',
      type({
        account_number_id: type('string').describe(
          'The identifier of the Account Number to retrieve.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_numbers/:account_number_id',
    describeRoute({
      operationId: 'update_an_account_number',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountNumberSchema) } },
          description: 'Account Number',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Update an Account Number',
    }),
    validator(
      'param',
      type({ account_number_id: type('string').describe('The identifier of the Account Number.') }),
    ),
    validator('json', UpdateAnAccountNumberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
