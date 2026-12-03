import { t, type UnwrapSchema } from 'elysia'
import { AssociationSchema } from '../../components/schemas'

export const VariationModel = {
  get_variant_sets_collectionQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('2'),
              t.Literal('10'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('40'),
              t.Literal('50'),
            ]),
            t.UnionEnum([2, 10, 20, 30, 40, 50], { default: 10 }),
          ]),
        )
        .Decode((v): 2 | 10 | 20 | 30 | 40 | 50 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  get_variant_analyzeParams: t.Object({ id: t.String() }),
  get_variant_analyzeResponse200: t.Array(AssociationSchema),
  get_variant_sets_archive_collectionParams: t.Object({
    year: t.Integer({ maximum: 9007199254740991 }),
    month: t.Integer({ maximum: 9007199254740991 }),
    day: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_variant_sets_archive_collectionQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('2'),
              t.Literal('10'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('40'),
              t.Literal('50'),
            ]),
            t.UnionEnum([2, 10, 20, 30, 40, 50], { default: 10 }),
          ]),
        )
        .Decode((v): 2 | 10 | 20 | 30 | 40 | 50 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  get_variant_set_itemParams: t.Object({ id: t.String() }),
  put_variant_set_itemParams: t.Object({ id: t.String() }),
  delete_variant_set_itemParams: t.Object({ id: t.String() }),
} as const

export type VariationModel = {
  [k in keyof typeof VariationModel]: UnwrapSchema<(typeof VariationModel)[k]>
}
