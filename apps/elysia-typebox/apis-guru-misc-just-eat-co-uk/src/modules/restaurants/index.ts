import { Elysia, t } from 'elysia'
import {
  _4XXErrorSchemaSchema,
  _500ErrorSchemaSchema,
  AvailabilitySchema,
  CategorySchema,
  CategoryBaseSchema,
  ClaimResolutionSchema,
  ClaimsResponseSchema,
  ConsumerErrorResponseSchema,
  DealItemVariationSchema,
  ExternalSearchResponseSchema,
  FeeSchema,
  IgnoredRestaurantIdsSchema,
  ItemSchema,
  ItemDecisionSchema,
  JustificationSchema,
  MenuSchema,
  MenuBaseSchema,
  MenuDealGroupSchema,
  MenuDealGroupBaseSchema,
  MenuIngestionResponseSchema,
  MenuItemSchema,
  MenuItemBaseSchema,
  MenuModifierSchema,
  MenuModifierGroupSchema,
  OrderClaimSchema,
  OrderClaimRestaurantResponseSchema,
  PagedAfterOnlyCursorResponseSchema,
  PagedAvailabilitiesResponseSchema,
  PagedCategoriesResponseSchema,
  PagedCategoryItemsResponseSchema,
  PagedDealItemVariationResponseSchema,
  PagedMenuDealGroupsResponseSchema,
  PagedMenuItemsResponseSchema,
  PagedMenuModifierGroupsResponseSchema,
  PagedVariationsResponseSchema,
  RestaurantDeliveryFeesSchema,
  RestaurantETAsSchema,
  RestaurantFeesSchema,
  RestaurantPromotedPlacementInfoSchema,
  SearchResponseSchema,
  SearchRestaurantSchema,
  SearchWebResponseSchema,
  ServiceTimesSchema,
  ServiceTimesCollectionSchema,
  ServiceTimesDaysSchema,
  ServiceTimesServicesSchema,
  ServiceTypeFeeConfigurationSchema,
  TimeSchema,
  UpdateOrderTimeRequest2Schema,
  VariationSchema,
  LocalDateTimeSchema,
  OrderTimeSchema,
} from '../../components/schemas'
import { RestaurantsModel } from './model'

export const restaurants = new Elysia()
  .model({
    _4XXErrorSchema: _4XXErrorSchemaSchema,
    _500ErrorSchema: _500ErrorSchemaSchema,
    Availability: AvailabilitySchema,
    Category: CategorySchema,
    CategoryBase: CategoryBaseSchema,
    ClaimResolution: ClaimResolutionSchema,
    ClaimsResponse: ClaimsResponseSchema,
    ConsumerErrorResponse: ConsumerErrorResponseSchema,
    DealItemVariation: DealItemVariationSchema,
    ExternalSearchResponse: ExternalSearchResponseSchema,
    Fee: FeeSchema,
    IgnoredRestaurantIds: IgnoredRestaurantIdsSchema,
    Item: ItemSchema,
    ItemDecision: ItemDecisionSchema,
    Justification: JustificationSchema,
    Menu: MenuSchema,
    MenuBase: MenuBaseSchema,
    MenuDealGroup: MenuDealGroupSchema,
    MenuDealGroupBase: MenuDealGroupBaseSchema,
    MenuIngestionResponse: MenuIngestionResponseSchema,
    MenuItem: MenuItemSchema,
    MenuItemBase: MenuItemBaseSchema,
    MenuModifier: MenuModifierSchema,
    MenuModifierGroup: MenuModifierGroupSchema,
    OrderClaim: OrderClaimSchema,
    OrderClaimRestaurantResponse: OrderClaimRestaurantResponseSchema,
    PagedAfterOnlyCursorResponse: PagedAfterOnlyCursorResponseSchema,
    PagedAvailabilitiesResponse: PagedAvailabilitiesResponseSchema,
    PagedCategoriesResponse: PagedCategoriesResponseSchema,
    PagedCategoryItemsResponse: PagedCategoryItemsResponseSchema,
    PagedDealItemVariationResponse: PagedDealItemVariationResponseSchema,
    PagedMenuDealGroupsResponse: PagedMenuDealGroupsResponseSchema,
    PagedMenuItemsResponse: PagedMenuItemsResponseSchema,
    PagedMenuModifierGroupsResponse: PagedMenuModifierGroupsResponseSchema,
    PagedVariationsResponse: PagedVariationsResponseSchema,
    RestaurantDeliveryFees: RestaurantDeliveryFeesSchema,
    RestaurantETAs: RestaurantETAsSchema,
    RestaurantFees: RestaurantFeesSchema,
    RestaurantPromotedPlacementInfo: RestaurantPromotedPlacementInfoSchema,
    SearchResponse: SearchResponseSchema,
    SearchRestaurant: SearchRestaurantSchema,
    SearchWebResponse: SearchWebResponseSchema,
    ServiceTimes: ServiceTimesSchema,
    ServiceTimesCollection: ServiceTimesCollectionSchema,
    ServiceTimesDays: ServiceTimesDaysSchema,
    ServiceTimesServices: ServiceTimesServicesSchema,
    ServiceTypeFeeConfiguration: ServiceTypeFeeConfigurationSchema,
    Time: TimeSchema,
    UpdateOrderTimeRequest2: UpdateOrderTimeRequest2Schema,
    Variation: VariationSchema,
    LocalDateTime: LocalDateTimeSchema,
    OrderTime: OrderTimeSchema,
  })
  .get('/restaurants/bylatlong', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RestaurantsModel.SearchByLocationQuery,
    headers: RestaurantsModel.SearchByLocationHeaders,
    response: {
      200: RestaurantsModel.SearchByLocationResponse200,
      400: RestaurantsModel.SearchByLocationResponse400,
      401: RestaurantsModel.SearchByLocationResponse401,
      500: RestaurantsModel.SearchByLocationResponse500,
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get restaurants by location',
      description: 'Provides details of all restaurants that deliver to the specified location',
      operationId: 'SearchByLocation',
    },
  })
  .get('/restaurants/bypostcode/:postcode', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.SearchByPostcodeParams,
    query: RestaurantsModel.SearchByPostcodeQuery,
    headers: RestaurantsModel.SearchByPostcodeHeaders,
    response: {
      200: RestaurantsModel.SearchByPostcodeResponse200,
      400: RestaurantsModel.SearchByPostcodeResponse400,
      401: RestaurantsModel.SearchByPostcodeResponse401,
      500: RestaurantsModel.SearchByPostcodeResponse500,
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get restaurants by postcode',
      description: 'Provides details of restaurants that deliver to the specified postcode',
      operationId: 'SearchByPostcode',
    },
  })
  .put('/restaurants/driver/eta', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RestaurantETAs',
    response: { 202: 'IgnoredRestaurantIds', 400: t.Void() },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Set ETA for pickup',
      description:
        'Set the average amount of time it will take a driver to collect a new order from a restaurant.',
      operationId: 'putRestaurantsDriverEta',
    },
  })
  .get('/restaurants/:tenant/:restaurantId/catalogue', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueParams,
    response: { 200: 'MenuBase', 404: '_4XXErrorSchema', 500: '_500ErrorSchema' },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get product catalogue',
      description: "Get details of the restaurant's product catalogue",
      operationId: 'getRestaurantsByTenantByRestaurantIdCatalogue',
    },
  })
  .get('/restaurants/:tenant/:restaurantId/catalogue/availabilities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueAvailabilitiesParams,
    query: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueAvailabilitiesQuery,
    response: {
      200: 'PagedAvailabilitiesResponse',
      400: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all availabilities',
      description: "Get all availabilities on the restaurant's menu",
      operationId: 'getRestaurantsByTenantByRestaurantIdCatalogueAvailabilities',
    },
  })
  .get('/restaurants/:tenant/:restaurantId/catalogue/categories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueCategoriesParams,
    query: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueCategoriesQuery,
    response: {
      200: 'PagedCategoriesResponse',
      400: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all categories',
      description: "Get all categories on the restaurant's menu",
      operationId: 'getRestaurantsByTenantByRestaurantIdCatalogueCategories',
    },
  })
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories/:categoryId/items',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueCategoriesByCategoryIdItemsParams,
      query:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueCategoriesByCategoryIdItemsQuery,
      response: {
        200: 'PagedCategoryItemsResponse',
        400: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Restaurants', 'publicly-accessible'],
        summary: 'Get all category item IDs',
        description: 'Get all item IDs which are assigned to the specified category',
        operationId: 'getRestaurantsByTenantByRestaurantIdCatalogueCategoriesByCategoryIdItems',
      },
    },
  )
  .get('/restaurants/:tenant/:restaurantId/catalogue/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsParams,
    query: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsQuery,
    response: {
      200: 'PagedMenuItemsResponse',
      400: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all menu items',
      description: "Get all menu items on the restaurant's menu",
      operationId: 'getRestaurantsByTenantByRestaurantIdCatalogueItems',
    },
  })
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsParams,
      query:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsQuery,
      response: {
        200: 'PagedMenuDealGroupsResponse',
        400: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Restaurants', 'publicly-accessible'],
        summary: 'Get all menu item deal groups',
        description: 'Get all deal groups for the menu item with the provided ID',
        operationId: 'getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroups',
      },
    },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups/:dealGroupId/dealitemvariations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsByDealGroupIdDealitemvariationsParams,
      query:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsByDealGroupIdDealitemvariationsQuery,
      response: {
        200: 'PagedDealItemVariationResponse',
        400: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Restaurants', 'publicly-accessible'],
        summary: 'Get all deal item variations for a deal group',
        description:
          'Get all deal item variations for the deal group with the specified ID, in the menu item with the specified ID',
        operationId:
          'getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdDealgroupsByDealGroupIdDealitemvariations',
      },
    },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/modifiergroups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdModifiergroupsParams,
      query:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdModifiergroupsQuery,
      response: {
        200: 'PagedMenuModifierGroupsResponse',
        400: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Restaurants', 'publicly-accessible'],
        summary: 'Get all menu item modifier groups',
        description: 'Get all modifier groups for the menu item with the provided ID',
        operationId: 'getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdModifiergroups',
      },
    },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/variations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdVariationsParams,
      query:
        RestaurantsModel.getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdVariationsQuery,
      response: {
        200: 'PagedVariationsResponse',
        400: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Restaurants', 'publicly-accessible'],
        summary: 'Get all menu item variations',
        description: 'Get all variations for the menu item with the provided ID',
        operationId: 'getRestaurantsByTenantByRestaurantIdCatalogueItemsByItemIdVariations',
      },
    },
  )
  .get('/restaurants/:tenant/:restaurantId/customerclaims', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCustomerclaimsParams,
    query: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCustomerclaimsQuery,
    headers: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCustomerclaimsHeaders,
    response: {
      200: 'ClaimsResponse',
      400: '_4XXErrorSchema',
      401: '_4XXErrorSchema',
      403: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurant Claims', 'publicly-accessible'],
      summary: 'Get claims',
      description: 'Provides claims for a given restaurant with optional filtering',
      operationId: 'getRestaurantsByTenantByRestaurantIdCustomerclaims',
      security: [{ Bearer: [] }],
    },
  })
  .get('/restaurants/:tenant/:restaurantId/customerclaims/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCustomerclaimsByIdParams,
    headers: RestaurantsModel.getRestaurantsByTenantByRestaurantIdCustomerclaimsByIdHeaders,
    response: {
      200: 'OrderClaim',
      401: '_4XXErrorSchema',
      403: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurant Claims', 'publicly-accessible'],
      summary: 'Get order claim',
      description: 'Get information about a order claim',
      operationId: 'getRestaurantsByTenantByRestaurantIdCustomerclaimsById',
      security: [{ Bearer: [] }],
    },
  })
  .post(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        RestaurantsModel.postRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseParams,
      headers:
        RestaurantsModel.postRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseHeaders,
      body: 'OrderClaimRestaurantResponse',
      response: {
        201: t.Void(),
        400: '_4XXErrorSchema',
        401: '_4XXErrorSchema',
        403: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        409: '_4XXErrorSchema',
        422: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Restaurant Claims', 'publicly-accessible'],
        summary: 'Submit a restaurant response for the claim',
        description:
          'Submit a restaurant response for the claim, where the restaurant can tell us if they accept or reject the claim',
        operationId: 'postRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponse',
        security: [{ Bearer: [] }],
      },
    },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse/justification',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        RestaurantsModel.putRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseJustificationParams,
      headers:
        RestaurantsModel.putRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseJustificationHeaders,
      body: 'Justification',
      response: {
        204: t.Void(),
        400: '_4XXErrorSchema',
        401: '_4XXErrorSchema',
        403: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        409: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Restaurant Claims', 'publicly-accessible'],
        summary: 'Add reason and comments to the response',
        description: 'Add reason and optional comments in case of rejection of order claim',
        operationId:
          'putRestaurantsByTenantByRestaurantIdCustomerclaimsByIdRestaurantresponseJustification',
        security: [{ Bearer: [] }],
      },
    },
  )
  .get('/restaurants/:tenant/:restaurantId/fees', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantsByTenantByRestaurantIdFeesParams,
    headers: RestaurantsModel.getRestaurantsByTenantByRestaurantIdFeesHeaders,
    response: {
      200: 'RestaurantFees',
      400: '_4XXErrorSchema',
      401: '_4XXErrorSchema',
      403: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get Restaurant Fees',
      description: 'Get the fees currently applied to a restaurant in a particular tenant',
      operationId: 'getRestaurantsByTenantByRestaurantIdFees',
      security: [{ Bearer: [] }],
    },
  })
  .put('/restaurants/:tenant/:restaurantId/fees', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.putRestaurantsByTenantByRestaurantIdFeesParams,
    headers: RestaurantsModel.putRestaurantsByTenantByRestaurantIdFeesHeaders,
    body: 'RestaurantFees',
    response: {
      200: 'RestaurantFees',
      400: '_4XXErrorSchema',
      401: '_4XXErrorSchema',
      403: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Create or Update Restaurant Fees',
      description: 'Creates or Updates the fees for a restaurant in a particular tenant',
      operationId: 'putRestaurantsByTenantByRestaurantIdFees',
      security: [{ Bearer: [] }],
    },
  })
  .get('/restaurants/:tenant/:restaurantId/menu', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantsByTenantByRestaurantIdMenuParams,
    headers: RestaurantsModel.getRestaurantsByTenantByRestaurantIdMenuHeaders,
    response: {
      301: 'Menu',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: 'ConsumerErrorResponse',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: "Get the latest version of the restaurant's full menu",
      description:
        'The endpoint will return a 301 redirect containing a URL that will grant access to the Menu file. The URL will only be available for a short period of time. The Menu file will be a single document containing the information that Just Eat has and uses to display the Menu on our customer clients. This will include a collection of items, a collection of Categories and a collection of Availabilities for when the items are available. Partners will be able to retrieve the Menu for any Restaurants that they currently manage.',
      operationId: 'getRestaurantsByTenantByRestaurantIdMenu',
    },
  })
  .put('/restaurants/:tenant/:restaurantId/menu', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.putMenuForIngestionParams,
    headers: RestaurantsModel.putMenuForIngestionHeaders,
    body: 'Menu',
    response: {
      202: 'MenuIngestionResponse',
      400: '_4XXErrorSchema',
      401: t.Void(),
      403: t.Void(),
      500: 'ConsumerErrorResponse',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Create or update a menu',
      description:
        'This will begin an asynchronous process that will lead to that menu becoming live on the Just Eat platform',
      operationId: 'putMenuForIngestion',
    },
  })
  .get('/restaurants/:tenant/:restaurantId/ordertimes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.GetOrderTimesParams,
    headers: RestaurantsModel.GetOrderTimesHeaders,
    response: {
      200: RestaurantsModel.GetOrderTimesResponse200,
      401: '_4XXErrorSchema',
      403: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['publicly-accessible', 'Restaurant OrderTimes'],
      summary: "Get the restaurant's delivery and collection lead times",
      description: 'Get list of the delivery and collection lead times supplied by the restaurant',
      operationId: 'GetOrderTimes',
    },
  })
  .put(
    '/restaurants/:tenant/:restaurantId/ordertimes/:dayOfWeek/:serviceType',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestaurantsModel.UpdateOrderTimeParams,
      headers: RestaurantsModel.UpdateOrderTimeHeaders,
      body: 'UpdateOrderTimeRequest2',
      response: {
        204: t.Void(),
        400: '_4XXErrorSchema',
        401: '_4XXErrorSchema',
        403: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['publicly-accessible', 'Restaurant OrderTimes'],
        summary: "Update the restaurant's delivery and collection lead times",
        description: "Update the restaurant's delivery and collection lead times",
        operationId: 'UpdateOrderTime',
      },
    },
  )
  .get('/restaurants/:tenant/:restaurantId/servicetimes', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.getRestaurantServiceTimesParams,
    response: {
      200: 'ServiceTimes',
      403: t.Void(),
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get service times',
      description:
        'Gets the service times (the weekly times at which a restaurant is in service for delivery or collection) for a restaurant',
      operationId: 'getRestaurantServiceTimes',
    },
  })
  .put('/restaurants/:tenant/:restaurantId/servicetimes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestaurantsModel.putRestaurantServiceTimesParams,
    body: 'ServiceTimes',
    response: {
      200: 'ServiceTimes',
      400: '_4XXErrorSchema',
      403: t.Void(),
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Create or update service times',
      description:
        'Creates or updates the service times (the weekly times at which a restaurant is in service for delivery or collection) for a restaurant',
      operationId: 'putRestaurantServiceTimes',
    },
  })
