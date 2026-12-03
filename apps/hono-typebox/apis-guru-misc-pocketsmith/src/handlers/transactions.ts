import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const transactionsHandler = new Hono()
  .get(
    '/transactions/:id',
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
    '/transactions/:id',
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
        amount: Type.Optional(
          Type.Number({ description: 'A new amount for the transaction.', examples: [225] }),
        ),
        category_id: Type.Optional(
          Type.Integer({
            description: 'The unique identifier of a new category for the transaction.',
            examples: [42],
          }),
        ),
        cheque_number: Type.Optional(
          Type.String({
            description: 'A new cheque number for the transaction.',
            examples: ['503113643691'],
          }),
        ),
        date: Type.Optional(
          Type.String({ description: 'A new date for the transaction.', examples: ['2018-02-27'] }),
        ),
        is_transfer: Type.Optional(
          Type.Boolean({
            description: 'Whether the transaction is a transfer or not.',
            examples: [false],
          }),
        ),
        labels: Type.Optional(
          Type.String({
            description: 'A new comma-separated set of labels for the transaction.',
            examples: ['foo,bar,baz'],
          }),
        ),
        memo: Type.Optional(
          Type.String({ description: 'A new memo for the transaction.', examples: ['Rent'] }),
        ),
        needs_review: Type.Optional(
          Type.Boolean({
            description: 'Whether the transaction needs to be reviewed or not.',
            examples: [false],
          }),
        ),
        note: Type.Optional(Type.String({ description: 'A new note for the transaction.' })),
        payee: Type.Optional(
          Type.String({ description: 'A new payee for the transaction.', examples: ['Bill'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:id',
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
  .get(
    '/transactions/:id/attachments',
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
  .post(
    '/transactions/:id/attachments',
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
        attachment_id: Type.Optional(
          Type.Integer({
            description: 'The unique identifier of the attachment.',
            examples: [1438154],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transaction_id/attachments/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        transaction_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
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
