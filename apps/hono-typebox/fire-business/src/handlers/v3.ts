import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  tbValidator(
    'param',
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
  tbValidator(
    'query',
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
  (c) => { throw new Error('Not implemented') },
)
