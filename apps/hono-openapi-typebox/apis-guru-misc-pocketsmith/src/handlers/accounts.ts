import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  TransactionSchema,
  _400Response,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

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

export const accountsHandler = new Hono()
  .get(
    '/accounts/:id',
    describeRoute({
      description: 'Gets an account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id',
    describeRoute({
      description: 'Updates and returns an account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currency_code: Type.Optional(
            Type.String({ description: 'A new currency code for the account.', examples: ['NZD'] }),
          ),
          is_net_worth: Type.Optional(
            Type.Boolean({
              description: 'Whether the account is a net worth account.',
              examples: [false],
            }),
          ),
          title: Type.Optional(
            Type.String({ description: 'A new title for the account.', examples: ['Savings'] }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('bank'),
                Type.Literal('credits'),
                Type.Literal('cash'),
                Type.Literal('loans'),
                Type.Literal('mortgage'),
                Type.Literal('stocks'),
                Type.Literal('vehicle'),
                Type.Literal('property'),
                Type.Literal('insurance'),
                Type.Literal('other_asset'),
                Type.Literal('other_liability'),
              ],
              { description: 'The type of the account.', examples: ['bank'] },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to an account by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TransactionSchema))),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(Type.String()),
          end_date: Type.Optional(Type.String()),
          updated_since: Type.Optional(Type.String()),
          uncategorised: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(Type.Union([Type.Literal('debit'), Type.Literal('credit')])),
          needs_review: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
