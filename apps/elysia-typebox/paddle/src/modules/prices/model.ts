import { t, type UnwrapSchema } from 'elysia'
import {
  MetaSchema,
  PaginatedMetaSchema,
  PriceSchema,
  PriceIncludesSchema,
  PriceWithProductCollectionIncludesSchema,
} from '../../components/schemas'

export const PricesModel = {
  listPricesQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    include: t.Optional(t.Array(t.Literal('product'))),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    product_id: t.Optional(t.Array(t.String())),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'archived'], {
          title: 'Status',
          description: 'Whether this entity can be used in Paddle.',
          default: undefined,
        }),
        { default: ['active'] },
      ),
    ),
    recurring: t.Optional(t.Boolean()),
    'billing_cycle.interval': t.Optional(
      t.UnionEnum(['day', 'week', 'month', 'year'], { default: undefined }),
    ),
    'billing_cycle.frequency': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    type: t.Optional(
      t.UnionEnum(['custom', 'standard'], {
        title: 'CatalogType',
        description:
          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
        default: undefined,
      }),
    ),
  }),
  listPricesHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listPricesResponse200: t.Object({
    data: t.Array(PriceIncludesSchema),
    meta: PaginatedMetaSchema,
  }),
  createPriceResponse201: t.Object({ data: PriceSchema, meta: MetaSchema }),
  getPriceParams: t.Object({ price_id: t.String() }),
  getPriceQuery: t.Object({ include: t.Optional(t.Array(t.Literal('product'))) }),
  getPriceResponse200: t.Object({
    data: PriceWithProductCollectionIncludesSchema,
    meta: MetaSchema,
  }),
  updatePriceParams: t.Object({ price_id: t.String() }),
  updatePriceResponse200: t.Object({ data: PriceSchema, meta: MetaSchema }),
} as const

export type PricesModel = { [k in keyof typeof PricesModel]: UnwrapSchema<(typeof PricesModel)[k]> }
