import { t, type UnwrapSchema } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _422Schema,
  Error400Schema,
  Error401Schema,
  Error403Schema,
  Error404Schema,
  Error422Schema,
  ProductsCreate400Schema,
  ProductsPatch400Schema,
  ProductsPatch422Schema,
} from '../../components/schemas'

export const V1Model = {
  productsListQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 20, default: 10 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 100000, default: 1 })),
    total_required: t.Optional(t.Boolean({ default: false })),
  }),
  productsListResponse400: t.Intersect([Error400Schema, _400Schema]),
  productsListResponse401: t.Intersect([Error401Schema, _401Schema]),
  productsListResponse403: t.Intersect([Error403Schema, _403Schema]),
  productsCreateHeaders: t.Object({
    prefer: t.Optional(t.String({ default: 'return=minimal' })),
    'paypal-request-id': t.Optional(t.String()),
  }),
  productsCreateResponse400: t.Intersect([Error400Schema, ProductsCreate400Schema]),
  productsCreateResponse401: t.Intersect([Error401Schema, _401Schema]),
  productsCreateResponse403: t.Intersect([Error403Schema, _403Schema]),
  productsCreateResponse422: t.Intersect([Error422Schema, _422Schema]),
  productsGetParams: t.Object({ product_id: t.String() }),
  productsGetResponse401: t.Intersect([Error401Schema, _401Schema]),
  productsGetResponse403: t.Intersect([Error403Schema, _403Schema]),
  productsGetResponse404: t.Intersect([Error404Schema, _404Schema]),
  productsPatchParams: t.Object({ product_id: t.String() }),
  productsPatchResponse400: t.Intersect([Error400Schema, ProductsPatch400Schema]),
  productsPatchResponse401: t.Intersect([Error401Schema, _401Schema]),
  productsPatchResponse403: t.Intersect([Error403Schema, _403Schema]),
  productsPatchResponse404: t.Intersect([Error404Schema, _404Schema]),
  productsPatchResponse422: t.Intersect([Error422Schema, ProductsPatch422Schema]),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
