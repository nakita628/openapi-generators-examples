import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AccountStatementSchema, AccountStatementListSchema, ErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const accountStatementsHandler = new Hono()
  .get(
    '/account_statements',
    describeRoute({
      operationId: 'list_account_statements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountStatementListSchema)),
            },
          },
          description: 'Account Statement List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Account Statements',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          account_id: Type.Optional(
            Type.String({
              description: 'Filter Account Statements to those belonging to the specified Account.',
            }),
          ),
          'statement_period_start.after': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'statement_period_start.before': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'statement_period_start.on_or_after': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'statement_period_start.on_or_before': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_statements/:account_statement_id',
    describeRoute({
      operationId: 'retrieve_an_account_statement',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountStatementSchema)) },
          },
          description: 'Account Statement',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account Statement',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_statement_id: Type.String({
            description: 'The identifier of the Account Statement to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
