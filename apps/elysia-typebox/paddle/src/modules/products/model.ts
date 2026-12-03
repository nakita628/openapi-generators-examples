import { t, type UnwrapSchema } from 'elysia'
import {
  MetaSchema,
  PaginatedMetaSchema,
  ProductSchema,
  ProductIncludesSchema,
} from '../../components/schemas'

export const ProductsModel = {
  listProductsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    include: t.Optional(t.Array(t.Literal('prices'))),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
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
    tax_category: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'digital-goods',
            'ebooks',
            'implementation-services',
            'professional-services',
            'saas',
            'software-programming-services',
            'standard',
            'training-services',
            'website-hosting',
          ],
          { title: 'Tax category', default: undefined },
        ),
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['custom', 'standard'], {
        title: 'CatalogType',
        description:
          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
        default: undefined,
      }),
    ),
  }),
  listProductsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listProductsResponse200: t.Object({
    data: t.Array(ProductIncludesSchema),
    meta: PaginatedMetaSchema,
  }),
  createProductResponse201: t.Object({ data: ProductSchema, meta: MetaSchema }),
  getProductParams: t.Object({ product_id: t.String() }),
  getProductQuery: t.Object({ include: t.Optional(t.Array(t.Literal('prices'))) }),
  getProductResponse200: t.Object({ data: ProductIncludesSchema, meta: MetaSchema }),
  updateProductParams: t.Object({ product_id: t.String() }),
  updateProductResponse200: t.Object({ data: ProductSchema, meta: MetaSchema }),
} as const

export type ProductsModel = {
  [k in keyof typeof ProductsModel]: UnwrapSchema<(typeof ProductsModel)[k]>
}
