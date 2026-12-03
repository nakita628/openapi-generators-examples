import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateAnExternalAccountParametersSchema,
  ErrorSchema,
  ExternalAccountSchema,
  ExternalAccountListSchema,
  UpdateAnExternalAccountParametersSchema,
} from '../components'

export const externalAccountsHandler = new Hono()
  .get(
    '/external_accounts',
    describeRoute({
      operationId: 'list_external_accounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExternalAccountListSchema) } },
          description: 'External Account List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List External Accounts',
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
        'status.in?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'active' | 'archived'").array(),
          )
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/external_accounts',
    describeRoute({
      operationId: 'create_an_external_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExternalAccountSchema) } },
          description: 'External Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an External Account',
    }),
    validator('json', CreateAnExternalAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/external_accounts/:external_account_id',
    describeRoute({
      operationId: 'retrieve_an_external_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExternalAccountSchema) } },
          description: 'External Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an External Account',
    }),
    validator(
      'param',
      type({
        external_account_id: type('string').describe('The identifier of the External Account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/external_accounts/:external_account_id',
    describeRoute({
      operationId: 'update_an_external_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExternalAccountSchema) } },
          description: 'External Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Update an External Account',
    }),
    validator(
      'param',
      type({ external_account_id: type('string').describe('The external account identifier.') }),
    ),
    validator('json', UpdateAnExternalAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
