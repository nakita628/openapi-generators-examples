import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TransactionSchema, ApiErrorV3Schema } from '../components'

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

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  describeRoute({
    summary: 'List transactions for an account',
    description:
      'This endpoint will retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages. You will need to enable PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS to use this endpoint.\n',
    tags: ['Transactions'],
    operationId: 'getTransactionsByAccountIdv3',
    responses: {
      '200': {
        description: 'An array of transaction objects for the account with a count (`total`).',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  links: Type.Optional(
                    Type.Array(
                      Type.Object({
                        rel: Type.Optional(
                          Type.String({
                            description:
                              'The relationship of this link to the current object - self, next, prev page.',
                            examples: ['self'],
                          }),
                        ),
                        href: Type.Optional(
                          Type.String({
                            description: 'The URL of the linked page',
                            examples: [
                              'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                            ],
                          }),
                        ),
                      }),
                    ),
                  ),
                  content: Type.Optional(Type.Array(TransactionSchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV3Schema)) }),
              ),
            ),
          },
        },
      },
      '401': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV3Schema)) }),
              ),
            ),
          },
        },
      },
      '403': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV3Schema)) }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        ican: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'The ican of the account to retrieve',
                pattern: '^-?\\d+$',
              }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The number of records to return. Defaults to 10 - max is 200.',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        dateRangeFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'A millisecond epoch time specifying the date range start date.',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        dateRangeTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'A millisecond epoch time specifying the date range end date.',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        startAfter: Type.Optional(
          Type.String({
            description:
              'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
