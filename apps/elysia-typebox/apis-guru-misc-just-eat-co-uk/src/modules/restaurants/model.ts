import { t, type UnwrapSchema } from 'elysia'
import {
  ExternalSearchResponseSchema,
  SearchResponseSchema,
  SearchWebResponseSchema,
  OrderTimeSchema,
} from '../../components/schemas'

export const RestaurantsModel = {
  SearchByLocationQuery: t.Object({
    latitude: t.Number(),
    longitude: t.Number(),
    cuisine: t.Optional(t.String()),
    restaurantName: t.Optional(t.String()),
    brandName: t.Optional(t.String()),
  }),
  SearchByLocationHeaders: t.Object({
    authorization: t.String(),
    'accept-tenant': t.Optional(t.String()),
  }),
  SearchByLocationResponse200: t.Union([
    SearchResponseSchema,
    ExternalSearchResponseSchema,
    SearchWebResponseSchema,
  ]),
  SearchByLocationResponse400: t.Object({}),
  SearchByLocationResponse401: t.Object({}),
  SearchByLocationResponse500: t.Object({}),
  SearchByPostcodeParams: t.Object({ postcode: t.String() }),
  SearchByPostcodeQuery: t.Object({
    cuisine: t.Optional(t.String()),
    restaurantName: t.Optional(t.String()),
    brandName: t.Optional(t.String()),
  }),
  SearchByPostcodeHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'accept-tenant': t.Optional(t.String()),
  }),
  SearchByPostcodeResponse200: t.Union([
    SearchResponseSchema,
    ExternalSearchResponseSchema,
    SearchWebResponseSchema,
  ]),
  SearchByPostcodeResponse400: t.Object({}),
  SearchByPostcodeResponse401: t.Object({}),
  SearchByPostcodeResponse500: t.Object({}),
  getRestaurantsByTenantByRestaurantIdCatalogueParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueAvailabilitiesParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueAvailabilitiesQuery: t.Object({
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    after: t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueCategoriesParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueCategoriesQuery: t.Object({
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    after: t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueCategoriesByCategoryIdItemsParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
    categoryId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueCategoriesByCategoryIdItemsQuery: t.Object({
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    after: t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsQuery: t.Object({
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    after: t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
    itemId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsQuery: t.Object({
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    after: t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsByDealGroupIdDealitemvariationsParams:
    t.Object({
      tenant: t.String(),
      restaurantId: t.String(),
      itemId: t.String(),
      dealGroupId: t.String(),
    }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsByDealGroupIdDealitemvariationsQuery:
    t.Object({
      limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      after: t.Optional(t.String()),
    }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdModifiergroupsParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
    itemId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdModifiergroupsQuery: t.Object({
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    after: t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdVariationsParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
    itemId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdVariationsQuery: t.Object({
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    after: t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdCustomerclaimsParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCustomerclaimsQuery: t.Object({
    fromDate: t.Optional(t.Union([t.Date(), t.Null()])),
    toDate: t.Optional(t.Union([t.Date(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getRestaurantsByTenantByRestaurantIdCustomerclaimsHeaders: t.Object({
    accept: t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdCustomerclaimsByIdParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
    id: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdCustomerclaimsByIdHeaders: t.Object({
    accept: t.Optional(t.String()),
  }),
  postRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
    id: t.String(),
  }),
  postRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseHeaders: t.Object({
    'content-type': t.String(),
  }),
  putRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseJustificationParams:
    t.Object({ tenant: t.String(), restaurantId: t.String(), id: t.String() }),
  putRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseJustificationHeaders:
    t.Object({ 'content-type': t.String() }),
  getRestaurantsByTenantByRestaurantIdFeesParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdFeesHeaders: t.Object({
    'user-agent': t.Optional(t.String()),
  }),
  putRestaurantsByTenantByRestaurantIdFeesParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
  }),
  putRestaurantsByTenantByRestaurantIdFeesHeaders: t.Object({
    'user-agent': t.Optional(t.String()),
  }),
  getRestaurantsByTenantByRestaurantIdMenuParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
  }),
  getRestaurantsByTenantByRestaurantIdMenuHeaders: t.Object({ authorization: t.String() }),
  putMenuForIngestionParams: t.Object({ tenant: t.String(), restaurantId: t.String() }),
  putMenuForIngestionHeaders: t.Object({
    authorization: t.String(),
    'content-type': t.Optional(t.String()),
  }),
  GetOrderTimesParams: t.Object({ tenant: t.String(), restaurantId: t.String() }),
  GetOrderTimesHeaders: t.Object({ authorization: t.String() }),
  GetOrderTimesResponse200: t.Array(OrderTimeSchema, { maxItems: 14, uniqueItems: true }),
  UpdateOrderTimeParams: t.Object({
    tenant: t.String(),
    restaurantId: t.String(),
    dayOfWeek: t.UnionEnum(
      ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      { default: undefined },
    ),
    serviceType: t.UnionEnum(['Delivery', 'Collection'], { default: undefined }),
  }),
  UpdateOrderTimeHeaders: t.Object({ authorization: t.String() }),
  getRestaurantServiceTimesParams: t.Object({ tenant: t.String(), restaurantId: t.String() }),
  putRestaurantServiceTimesParams: t.Object({ tenant: t.String(), restaurantId: t.String() }),
} as const

export type RestaurantsModel = {
  [k in keyof typeof RestaurantsModel]: UnwrapSchema<(typeof RestaurantsModel)[k]>
}
