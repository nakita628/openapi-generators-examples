import { t, type UnwrapSchema } from 'elysia'
import { TransactionSchema } from '../../components/schemas'

export const CategoriesModel = {
  getCategoriesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putCategoriesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putCategoriesByIdBody: t.Object({
    colour: t.Optional(
      t.String({ example: '#e0e7ff', description: 'A new CSS-style hex colour for the category.' }),
    ),
    is_bill: t.Optional(
      t.Boolean({ example: true, description: 'Set the category as a bill category.' }),
    ),
    is_transfer: t.Optional(
      t.Boolean({ example: false, description: 'Set the category as a transfer category.' }),
    ),
    parent_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description:
          'The unique identifier of a parent category for the category, making this category a child of that category.',
      }),
    ),
    refund_behaviour: t.Optional(
      t.Union([
        t.Union([t.Literal('debits_are_deductions'), t.Literal('credits_are_refunds'), t.Null()], {
          example: 'credits_are_refunds',
          description: 'Set the refund behaviour of the category.',
        }),
        t.Null(),
      ]),
    ),
    roll_up: t.Optional(
      t.Boolean({
        example: false,
        description: 'Set the category to be rolled up into its parent category.',
      }),
    ),
    title: t.Optional(t.String({ example: 'Food', description: 'A new title for the category.' })),
  }),
  deleteCategoriesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postCategoriesByIdCategory_rulesParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postCategoriesByIdCategory_rulesBody: t.Object({
    apply_to_all: t.Optional(
      t.Boolean({
        example: false,
        description: 'Apply the created category rule to all transactions.',
      }),
    ),
    apply_to_uncategorised: t.Optional(
      t.Boolean({
        example: true,
        description: 'Apply the created category rule to all uncategorised transactions.',
      }),
    ),
    payee_matches: t.String({
      example: 'Countdown',
      description: 'The keyword/s to match the transaction payees.',
    }),
  }),
  getCategoriesByIdTransactionsParams: t.Object({ id: t.String() }),
  getCategoriesByIdTransactionsQuery: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    updated_since: t.Optional(t.String()),
    uncategorised: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.UnionEnum(['debit', 'credit'], { default: undefined })),
    needs_review: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCategoriesByIdTransactionsResponse200: t.Array(TransactionSchema),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
