import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        'status.in': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['active', 'archived'])),
          )
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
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
      z.object({
        external_account_id: z
          .string()
          .meta({ description: 'The identifier of the External Account.' }),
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
      z.object({
        external_account_id: z.string().meta({ description: 'The external account identifier.' }),
      }),
    ),
    validator('json', UpdateAnExternalAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
