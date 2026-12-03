import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AccountStatementSchema, AccountStatementListSchema, ErrorSchema } from '../components'

export const accountStatementsHandler = new Hono()
  .get(
    '/account_statements',
    describeRoute({
      operationId: 'list_account_statements',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountStatementListSchema) } },
          description: 'Account Statement List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Account Statements',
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
        account_id: z
          .string()
          .meta({
            description: 'Filter Account Statements to those belonging to the specified Account.',
          })
          .exactOptional(),
        'statement_period_start.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'statement_period_start.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'statement_period_start.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'statement_period_start.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_statements/:account_statement_id',
    describeRoute({
      operationId: 'retrieve_an_account_statement',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountStatementSchema) } },
          description: 'Account Statement',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account Statement',
    }),
    validator(
      'param',
      z.object({
        account_statement_id: z
          .string()
          .meta({ description: 'The identifier of the Account Statement to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
