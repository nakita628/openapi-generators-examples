import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountListSchema,
  CreateAnAccountParametersSchema,
  ErrorSchema,
  UpdateAnAccountParametersSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      operationId: 'list_accounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountListSchema) } },
          description: 'Account List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Accounts',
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
        'entity_id?': type('string').describe(
          'Filter Accounts for those belonging to the specified Entity.',
        ),
        'status?': type("'open' | 'closed'").describe(
          'Filter Accounts for those with the specified status.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      operationId: 'create_an_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an Account',
    }),
    validator('json', CreateAnAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'retrieve_an_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account',
    }),
    validator(
      'param',
      type({ account_id: type('string').describe('The identifier of the Account to retrieve.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'update_an_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Update an Account',
    }),
    validator(
      'param',
      type({ account_id: type('string').describe('The identifier of the Account to update.') }),
    ),
    validator('json', UpdateAnAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/close',
    describeRoute({
      operationId: 'close_an_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Close an Account',
    }),
    validator(
      'param',
      type({ account_id: type('string').describe('The identifier of the Account to close.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
