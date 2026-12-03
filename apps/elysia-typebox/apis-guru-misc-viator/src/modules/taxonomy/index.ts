import { Elysia } from 'elysia'
import {
  BasicErrorModelSchema,
  DestinationTypeSchema,
  IataCodeSchema,
  TopXSchema,
  WebURLSchema,
} from '../../components/schemas'
import { TaxonomyModel } from './model'

export const taxonomy = new Elysia()
  .model({
    BasicErrorModel: BasicErrorModelSchema,
    DestinationType: DestinationTypeSchema,
    IataCode: IataCodeSchema,
    TopX: TopXSchema,
    WebURL: WebURLSchema,
  })
  .post('/taxonomy/attractions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TaxonomyModel.taxonomyAttractionsHeaders,
    body: TaxonomyModel.taxonomyAttractionsBody,
    response: { 200: TaxonomyModel.taxonomyAttractionsResponse200 },
    detail: {
      tags: ['Taxonomy services'],
      summary: '/taxonomy/attractions',
      description:
        "Get attractions\n- Retrieves a list of attractions (things like the Eiffel Tower or Empire State Building) and their associated unique numeric identifiers\n- The attraction's identifier (`seoId`) can be used as a means of searching for available products; for example, in the [/search/products](#operation/searchProducts) service.\n",
      operationId: 'taxonomyAttractions',
    },
  })
  .get('/taxonomy/categories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TaxonomyModel.taxonomyCategoriesQuery,
    headers: TaxonomyModel.taxonomyCategoriesHeaders,
    response: { 200: TaxonomyModel.taxonomyCategoriesResponse200 },
    detail: {
      tags: ['Taxonomy services'],
      summary: '/taxonomy/categories',
      description:
        'Get all product categories\n- Retrieves a list of product categories for a destination that can be used as a means of filtering when searching for products using the [/search/products](/#operation/searchProducts) service\n- This service can be used to get a list of all categories and subcategories for a destination by including its `destId`, or you can omit the `destId` to get a list of all categories and subcategories\n- **Note:** If no `destId` is passed, `productCount` and `thumbnailURL` will be `null` as they are destination-specific fields\n',
      operationId: 'taxonomyCategories',
    },
  })
  .get('/taxonomy/destinations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TaxonomyModel.taxonomyDestinationsHeaders,
    response: { 200: TaxonomyModel.taxonomyDestinationsResponse200 },
    detail: {
      tags: ['Taxonomy services'],
      summary: '/taxonomy/destinations',
      description:
        'Get details of all destinations supported by this API\n- Retrieves all the country taxonomy/city nodes as a flat list\n- Returns a complete list of Viator destinations, including destination names and parent identifiers\n- Used to provide navigation through drill down lists or combo boxes\n',
      operationId: 'taxonomyDestinations',
    },
  })
