import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const transactionAccountsHandler = new Hono()
  .get(
    '/transaction_accounts/:id',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transaction_accounts/:id',
    tbValidator(
      'param',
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
    tbValidator(
      'json',
      Type.Object({
        institution_id: Type.Optional(
          Type.Integer({
            description: 'The unique identifier of a new institution for the transaction account.',
            examples: [42],
          }),
        ),
        starting_balance: Type.Optional(
          Type.Number({
            description: 'The starting balance amount of the transaction account.',
            examples: [3547.45],
          }),
        ),
        starting_balance_date: Type.Optional(
          Type.String({
            description: 'The starting balance date of the transaction account.',
            examples: ['2015-03-15'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction_accounts/:id/transactions',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction_accounts/:id/transactions',
    tbValidator(
      'param',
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
    tbValidator(
      'json',
      Type.Object({
        amount: Type.Number({
          description:
            'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
          examples: [11.5],
        }),
        category_id: Type.Optional(
          Type.Integer({
            description: 'The unique identifier of a category for the transaction.',
            examples: [42],
          }),
        ),
        cheque_number: Type.Optional(
          Type.String({ description: 'A cheque number for the transaction.' }),
        ),
        date: Type.String({
          description: 'The date when the transaction occurred.',
          examples: ['2018-02-27'],
        }),
        is_transfer: Type.Optional(
          Type.Boolean({
            description: 'Whether the transaction should be indicated as a transfer.',
            examples: [false],
          }),
        ),
        labels: Type.Optional(
          Type.String({
            description: 'A set of comma-separated labels for the transaction.',
            examples: ['lunch,mexican'],
          }),
        ),
        memo: Type.Optional(Type.String({ description: 'A memo for the transaction.' })),
        needs_review: Type.Optional(
          Type.Boolean({
            description: 'Whether the transaction needs to be reviewed or not.',
            examples: [false],
          }),
        ),
        note: Type.Optional(
          Type.String({
            description: 'A note for the transaction.',
            examples: ['I really enjoyed the loaded corn chips'],
          }),
        ),
        payee: Type.String({
          description: 'The payee/merchant of the transaction.',
          examples: ['Tex Otago'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
