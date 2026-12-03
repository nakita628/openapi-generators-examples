import { t, type UnwrapSchema } from 'elysia'
import {
  DiscountResponseSchema,
  ProductCountResponseSchema,
  ProductResponseSchema,
  VariantOptionsResponseSchema,
} from '../../components/schemas'

export const OrganizationsModel = {
  getProductTypesParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  createCategoriesParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  deleteCategoryParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    categoryUuid: t.String({ format: 'uuid' }),
  }),
  renameCategoryParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    categoryUuid: t.String({ format: 'uuid' }),
  }),
  getAllDiscountsParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getAllDiscountsResponse200: t.Array(DiscountResponseSchema),
  createDiscountParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getDiscountParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    discountUuid: t.String({ format: 'uuid' }),
  }),
  getDiscountHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  updateDiscountParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    discountUuid: t.String({ format: 'uuid' }),
  }),
  updateDiscountHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  deleteDiscountParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    discountUuid: t.String({ format: 'uuid' }),
  }),
  getAllImageUrlsParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getLatestImportStatusParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getStatusByUuidParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    importUuid: t.String({ format: 'uuid' }),
  }),
  importLibraryV2Params: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getLibraryParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getLibraryQuery: t.Object({
    eventLogUuid: t.Optional(t.String({ format: 'uuid' })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 500, default: 500 })),
    offset: t.Optional(t.String()),
    all: t.Optional(t.Boolean()),
  }),
  getAllProductsInPosParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getAllProductsInPosResponse200: t.Array(ProductResponseSchema),
  createProductParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  createProductQuery: t.Object({ returnEntity: t.Optional(t.Boolean({ default: false })) }),
  deleteProductsParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  deleteProductsQuery: t.Object({ uuid: t.Array(t.String({ format: 'uuid' })) }),
  createProductSlugParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getAllOptionsParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getAllOptionsResponse200: t.Array(VariantOptionsResponseSchema),
  getAllProductsV2Params: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  getAllProductsV2Query: t.Object({ sort: t.Optional(t.Boolean()) }),
  getAllProductsV2Response200: t.Array(ProductResponseSchema),
  countAllProductsParams: t.Object({ organizationUuid: t.String({ format: 'uuid' }) }),
  countAllProductsResponse200: t.Array(ProductCountResponseSchema),
  updateProductParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    productUuid: t.String({ format: 'uuid' }),
  }),
  updateProductHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  getProductParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    productUuid: t.String({ format: 'uuid' }),
  }),
  getProductHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  deleteProductParams: t.Object({
    organizationUuid: t.String({ format: 'uuid' }),
    productUuid: t.String({ format: 'uuid' }),
  }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
