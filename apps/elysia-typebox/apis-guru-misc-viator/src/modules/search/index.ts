import { Elysia } from 'elysia'
import {
  SearchFreetextResponseSchema,
  BasicErrorModelSchema,
  BookingEngineIdSchema,
  MerchantNetPriceFromSchema,
  MerchantNetPriceFromFormattedSchema,
  OnRequestPeriodSchema,
  OnSaleSchema,
  PriceSchema,
  PriceFormattedSchema,
  RatingSchema,
  ReviewCountSchema,
  RrpSchema,
  RrpFormattedSchema,
  SavingAmountSchema,
  SavingAmountFormatedSchema,
  SortOrderSchema,
  TopXSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    SearchFreetextResponse: SearchFreetextResponseSchema,
    BasicErrorModel: BasicErrorModelSchema,
    BookingEngineId: BookingEngineIdSchema,
    MerchantNetPriceFrom: MerchantNetPriceFromSchema,
    MerchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
    OnRequestPeriod: OnRequestPeriodSchema,
    OnSale: OnSaleSchema,
    Price: PriceSchema,
    PriceFormatted: PriceFormattedSchema,
    Rating: RatingSchema,
    ReviewCount: ReviewCountSchema,
    Rrp: RrpSchema,
    RrpFormatted: RrpFormattedSchema,
    SavingAmount: SavingAmountSchema,
    SavingAmountFormated: SavingAmountFormatedSchema,
    SortOrder: SortOrderSchema,
    TopX: TopXSchema,
    TranslationLevel: TranslationLevelSchema,
    WebURL: WebURLSchema,
  })
  .post('/search/freetext', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SearchModel.searchFreetextHeaders,
    body: SearchModel.searchFreetextBody,
    response: { 200: SearchModel.searchFreetextResponse200 },
    detail: {
      tags: ['Product services'],
      summary: '/search/freetext',
      description:
        'Free text search\n- This service provides a **free text search across all products and destinations**\n- The `text` parameter is required\n- **Note:** results include a type indicator (`type`) that you can use to display each result appropriately based on its content\n',
      operationId: 'searchFreetext',
    },
  })
  .post('/search/products', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SearchModel.searchProductsHeaders,
    body: SearchModel.searchProductsBody,
    response: { 200: SearchModel.searchProductsResponse200 },
    detail: {
      tags: ['Product services'],
      summary: '/search/products',
      description:
        'Search for products\nThis service is used to search for products based on various criteria; such as:\n* the destination (locale) in which it operates\n* its association with a tourist attraction\n* its category and/or subcategory\n* the time period during which it operates\nThe fields you include in the request body for this service determine the kind of search that will be performed.\n\n**&lt;u&gt;Note&lt;/u&gt;**: \n\n* You can search **EITHER** by destination (`destId`) **OR** by attraction-link (`seoId`), but not both.\n* The destination identifier (`destId`) can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service.\n* The category (`catId`) and subcategory (`subCatId`) identifiers can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service.\n* The attraction identifier (`seoId`) can be retrieved from the [/taxonomy/attractions](#operation/taxonomyAttractions) service.\n\n**&lt;u&gt;Examples&lt;/u&gt;**:\n\n**Search by destination**:\n\n* E.g., "Top ten highest-rated yoga classes operating in Las Vegas:\n```javascript\n{\n    "destId": 684,\n    "subCatId": 26052,\n    "sortOrder": "REVIEW_AVG_RATING_D",\n    "topX": "1-3"\n}\n```\n\n**Search by attraction-link**:\n\n* E.g., "Products related to Everglades National Park operating 21-26 May 2019 in order of descending price":\n```javascript\n{\n    "seoId": 1115,\n    "sortOrder": "PRICE_FROM_D",\n    "topX": "1-3"\n}\n```\n\n**&lt;u&gt;\'Freesale-only\' merchants&lt;/u&gt;**:\n- Merchants with a "freesale only" key *must* pass `startDate` and `endDate` to this service to retrieve a list of all available \'freesale\' products (and \'freesale/on-request\' products that are currently \'freesale\') in the destination. \n- E.g., the following request body will result in \'freesale/on-request\' products within their on-request period not appearing in the results from this service. \n```javascript\n{\n    "destId": 684,\n    "startDate": "2020-02-21",\n    "endDate": "2020-03-21",\n    "sortOrder": "PRICE_FROM_D",\n    "topX": "1-3"\n}\n```\n\n- If `startDate` and `endDate` are omitted, \'freesale/on-request\' products that are presently within their on-request period may appear to be available to customers, but won\'t be available at the time of booking.\n',
      operationId: 'searchProducts',
    },
  })
  .post('/search/products/codes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SearchModel.searchProductsCodesHeaders,
    body: SearchModel.searchProductsCodesBody,
    response: { 200: SearchModel.searchProductsCodesResponse200 },
    detail: {
      tags: ['Product services'],
      summary: '/search/products/codes',
      description:
        "Search by product code\n- This service returns an array of products given an array of product identifiers that is useful for wishlist / shopping cart / user account display \n- **Note**: requesting an inactive or non-existent product code will return `0`, `null` and blank values (as per the 'invalid_product' example).\n",
      operationId: 'searchProductsCodes',
    },
  })
