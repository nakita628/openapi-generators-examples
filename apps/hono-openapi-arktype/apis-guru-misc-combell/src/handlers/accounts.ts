import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountDetailSchema,
  AssetTypeSchema,
  BadRequestResponseSchema,
  CreateAccountSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      operationId: 'GetAccounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AccountSchema).array()) } },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Overview of accounts',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      type({
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The number of items to skip in the resultset.'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        'asset_type?': AssetTypeSchema,
        'identifier?': type('string | null').describe(
          'Return only accounts, matching the specified identifier.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      description:
        'The creation of an account requires some background processing. There is no instant feedback of the creation status.',
      operationId: 'CreateAccount',
      responses: {
        '202': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create a new account',
      tags: ['Accounts'],
    }),
    validator('json', CreateAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    describeRoute({
      description: '',
      operationId: 'GetAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountDetailSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get a specific account',
      tags: ['Accounts'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The id of the account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
