import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          'status.in': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['active', 'archived'])),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        }),
      ),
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
      v.object({
        external_account_id: v.pipe(
          v.string(),
          v.description('The identifier of the External Account.'),
        ),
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
      v.object({
        external_account_id: v.pipe(v.string(), v.description('The external account identifier.')),
      }),
    ),
    validator('json', UpdateAnExternalAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
