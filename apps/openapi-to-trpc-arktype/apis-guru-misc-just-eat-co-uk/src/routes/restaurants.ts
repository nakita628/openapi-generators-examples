import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClaimsResponseSchema,
  ExternalSearchResponseSchema,
  FeeSchema,
  IgnoredRestaurantIdsSchema,
  ItemDecisionSchema,
  JustificationSchema,
  MenuBaseSchema,
  MenuIngestionResponseSchema,
  MenuSchema,
  OrderClaimSchema,
  OrderTimeSchema,
  PagedAvailabilitiesResponseSchema,
  PagedCategoriesResponseSchema,
  PagedCategoryItemsResponseSchema,
  PagedDealItemVariationResponseSchema,
  PagedMenuDealGroupsResponseSchema,
  PagedMenuItemsResponseSchema,
  PagedMenuModifierGroupsResponseSchema,
  PagedVariationsResponseSchema,
  RestaurantETAsSchema,
  RestaurantFeesSchema,
  SearchResponseSchema,
  SearchWebResponseSchema,
  ServiceTimesDaysSchema,
  ServiceTimesSchema,
} from '../components'

const t = initTRPC.create()

export const restaurantsRouter = t.router({
  getRestaurantsBylatlong: t.procedure
    .input(
      type({
        latitude: 'number',
        longitude: 'number',
        'cuisine?': 'string',
        'restaurantName?': 'string',
        'brandName?': 'string',
      }),
    )
    .output(
      type(type(SearchResponseSchema).or(ExternalSearchResponseSchema)).or(SearchWebResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsBypostcodePostcode: t.procedure
    .input(
      type({
        postcode: 'string',
        'cuisine?': 'string',
        'restaurantName?': 'string',
        'brandName?': 'string',
      }),
    )
    .output(
      type(type(SearchResponseSchema).or(ExternalSearchResponseSchema)).or(SearchWebResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsDriverEta: t.procedure
    .input(RestaurantETAsSchema)
    .output(IgnoredRestaurantIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogue: t.procedure
    .input(type({ tenant: 'string', restaurantId: 'string' }))
    .output(MenuBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueAvailabilities: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(PagedAvailabilitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueCategories: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(PagedCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        categoryId: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(PagedCategoryItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItems: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(PagedMenuItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        itemId: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(PagedMenuDealGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations:
    t.procedure
      .input(
        type({
          tenant: 'string',
          restaurantId: 'string',
          itemId: 'string',
          dealGroupId: 'string',
          limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'after?': 'string',
        }),
      )
      .output(PagedDealItemVariationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        itemId: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(PagedMenuModifierGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        itemId: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(PagedVariationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCustomerclaims: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        'fromDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100 | null',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
      }),
    )
    .output(ClaimsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdCustomerclaimsId: t.procedure
    .input(type({ tenant: 'string', restaurantId: 'string', id: 'string' }))
    .output(OrderClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponse: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        id: 'string',
        'decision?': type("'Accepted' | 'Rejected' | 'PartiallyAccepted'").describe(
          'Decision on the claim',
        ),
        'items?': type(type(ItemDecisionSchema).array())
          .or('null')
          .describe('Decisions on the items of a claim'),
        'justification?': JustificationSchema.describe('Reasons why of the decision for the claim'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustification: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        id: 'string',
        'comments?': type('string | null').describe(
          'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
        ),
        'reason?': type(
          "'AlreadyRefunded' | 'ItemReplaced' | 'PartialRefundRequired' | 'WasNotMissing' | 'WillRedeliver' | 'OrderWasHot' | 'OrderWasOnTime' | 'OrderWasPacked' | 'FoodWasIntact' | 'AddExtraItem' | 'Other'",
        ).describe('One of the predefined reasons'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdFees: t.procedure
    .input(type({ tenant: 'string', restaurantId: 'string' }))
    .output(RestaurantFeesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdFees: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        'bagFee?': FeeSchema.describe(
          'A fee applied for bags used for delivery and collection orders',
        ),
      }),
    )
    .output(RestaurantFeesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdMenu: t.procedure
    .input(type({ tenant: 'string', restaurantId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdMenu: t.procedure
    .input(type({ tenant: 'string', restaurantId: 'string', body: MenuSchema }))
    .output(MenuIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdOrdertimes: t.procedure
    .input(type({ tenant: 'string', restaurantId: 'string' }))
    .output(
      type(type(OrderTimeSchema).array())
        .and(type('unknown[] <= 14'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceType: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        dayOfWeek:
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
        serviceType: "'Delivery' | 'Collection'",
        'lowerBoundMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Order time lower bound value, in minutes.'),
        'upperBoundMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Order time upper bound value, in minutes.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestaurantsTenantRestaurantIdServicetimes: t.procedure
    .input(type({ tenant: 'string', restaurantId: 'string' }))
    .output(ServiceTimesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestaurantsTenantRestaurantIdServicetimes: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantId: 'string',
        'serviceTimes?': ServiceTimesDaysSchema.describe(
          'The desired times at which a restaurant is in service',
        ),
      }),
    )
    .output(ServiceTimesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
