import { Hono } from 'hono'
import {
  getRestaurantsBylatlongHandler,
  getRestaurantsBypostcodePostcodeHandler,
  putRestaurantsDriverEtaHandler,
  getRestaurantsTenantRestaurantIdCatalogueHandler,
  getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesHandler,
  getRestaurantsTenantRestaurantIdCatalogueCategoriesHandler,
  getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsHandler,
  getRestaurantsTenantRestaurantIdCatalogueItemsHandler,
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsHandler,
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsHandler,
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsHandler,
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsHandler,
  getRestaurantsTenantRestaurantIdCustomerclaimsHandler,
  getRestaurantsTenantRestaurantIdCustomerclaimsIdHandler,
  postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseHandler,
  putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationHandler,
  getRestaurantsTenantRestaurantIdFeesHandler,
  putRestaurantsTenantRestaurantIdFeesHandler,
  getRestaurantsTenantRestaurantIdMenuHandler,
  putRestaurantsTenantRestaurantIdMenuHandler,
  getRestaurantsTenantRestaurantIdOrdertimesHandler,
  putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeHandler,
  getRestaurantsTenantRestaurantIdServicetimesHandler,
  putRestaurantsTenantRestaurantIdServicetimesHandler,
} from '../routes'

export const restaurantsHandler = new Hono()
  .get(
    '/restaurants/bylatlong',
    getRestaurantsBylatlongHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restaurants/bypostcode/:postcode',
    getRestaurantsBypostcodePostcodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restaurants/driver/eta',
    putRestaurantsDriverEtaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue',
    getRestaurantsTenantRestaurantIdCatalogueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/availabilities',
    getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories',
    getRestaurantsTenantRestaurantIdCatalogueCategoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories/:categoryId/items',
    getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items',
    getRestaurantsTenantRestaurantIdCatalogueItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups',
    getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups/:dealGroupId/dealitemvariations',
    getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/modifiergroups',
    getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/variations',
    getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims',
    getRestaurantsTenantRestaurantIdCustomerclaimsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id',
    getRestaurantsTenantRestaurantIdCustomerclaimsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse',
    postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse/justification',
    putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/fees',
    getRestaurantsTenantRestaurantIdFeesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restaurants/:tenant/:restaurantId/fees',
    putRestaurantsTenantRestaurantIdFeesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/menu',
    getRestaurantsTenantRestaurantIdMenuHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restaurants/:tenant/:restaurantId/menu',
    putRestaurantsTenantRestaurantIdMenuHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/ordertimes',
    getRestaurantsTenantRestaurantIdOrdertimesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restaurants/:tenant/:restaurantId/ordertimes/:dayOfWeek/:serviceType',
    putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    getRestaurantsTenantRestaurantIdServicetimesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    putRestaurantsTenantRestaurantIdServicetimesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
