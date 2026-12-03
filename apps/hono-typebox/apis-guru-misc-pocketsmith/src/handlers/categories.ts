import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:id',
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
    '/categories/:id',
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
        colour: Type.Optional(
          Type.String({
            description: 'A new CSS-style hex colour for the category.',
            examples: ['#e0e7ff'],
          }),
        ),
        is_bill: Type.Optional(
          Type.Boolean({ description: 'Set the category as a bill category.', examples: [true] }),
        ),
        is_transfer: Type.Optional(
          Type.Boolean({
            description: 'Set the category as a transfer category.',
            examples: [false],
          }),
        ),
        parent_id: Type.Optional(
          Type.Integer({
            description:
              'The unique identifier of a parent category for the category, making this category a child of that category.',
            examples: [42],
          }),
        ),
        refund_behaviour: Type.Optional(
          Type.Union([
            Type.Union(
              [Type.Literal('debits_are_deductions'), Type.Literal('credits_are_refunds')],
              {
                description: 'Set the refund behaviour of the category.',
                examples: ['credits_are_refunds'],
              },
            ),
            Type.Null(),
          ]),
        ),
        roll_up: Type.Optional(
          Type.Boolean({
            description: 'Set the category to be rolled up into its parent category.',
            examples: [false],
          }),
        ),
        title: Type.Optional(
          Type.String({ description: 'A new title for the category.', examples: ['Food'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:id',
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
    '/categories/:id/category_rules',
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
        apply_to_all: Type.Optional(
          Type.Boolean({
            description: 'Apply the created category rule to all transactions.',
            examples: [false],
          }),
        ),
        apply_to_uncategorised: Type.Optional(
          Type.Boolean({
            description: 'Apply the created category rule to all uncategorised transactions.',
            examples: [true],
          }),
        ),
        payee_matches: Type.String({
          description: 'The keyword/s to match the transaction payees.',
          examples: ['Countdown'],
        }),
        category_id: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id/transactions',
    tbValidator('param', Type.Object({ id: Type.String() })),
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
