import { Elysia } from 'elysia'
import {
  CTASettingsSchema,
  CardSettingsSchema,
  CategorySchema,
  CollectionSchema,
  ContactSchema,
  CustomSettingsSchema,
  EcosystemSchema,
  FileSchema,
  GetCategoriesResponseSchema,
  GetCategoryResponseSchema,
  GetCollectionResponseSchema,
  GetCollectionsResponseSchema,
  GetEcosystemResponseSchema,
  GetListingResponseSchema,
  GetListingsResponseSchema,
  GetProductResponseSchema,
  GetProductsResponseSchema,
  IntegrationSettingsSchema,
  LeadFormSettingsSchema,
  LinksSchema,
  ListingSchema,
  ListingSettingsSchema,
  LogoSchema,
  MastheadSettingsSchema,
  MediaSchema,
  MetaSchema,
  MetaTagSettingsSchema,
  PartnerSchema,
  ProductSchema,
  ScreenshotSchema,
  TranslationSchema,
  TranslationsSchema,
} from '../../components/schemas'
import { EcosystemsModel } from './model'

export const ecosystems = new Elysia()
  .model({
    CTASettings: CTASettingsSchema,
    CardSettings: CardSettingsSchema,
    Category: CategorySchema,
    Collection: CollectionSchema,
    Contact: ContactSchema,
    CustomSettings: CustomSettingsSchema,
    Ecosystem: EcosystemSchema,
    File: FileSchema,
    GetCategoriesResponse: GetCategoriesResponseSchema,
    GetCategoryResponse: GetCategoryResponseSchema,
    GetCollectionResponse: GetCollectionResponseSchema,
    GetCollectionsResponse: GetCollectionsResponseSchema,
    GetEcosystemResponse: GetEcosystemResponseSchema,
    GetListingResponse: GetListingResponseSchema,
    GetListingsResponse: GetListingsResponseSchema,
    GetProductResponse: GetProductResponseSchema,
    GetProductsResponse: GetProductsResponseSchema,
    IntegrationSettings: IntegrationSettingsSchema,
    LeadFormSettings: LeadFormSettingsSchema,
    Links: LinksSchema,
    Listing: ListingSchema,
    ListingSettings: ListingSettingsSchema,
    Logo: LogoSchema,
    MastheadSettings: MastheadSettingsSchema,
    Media: MediaSchema,
    Meta: MetaSchema,
    MetaTagSettings: MetaTagSettingsSchema,
    Partner: PartnerSchema,
    Product: ProductSchema,
    Screenshot: ScreenshotSchema,
    Translation: TranslationSchema,
    Translations: TranslationsSchema,
  })
  .get('/ecosystems/:ecosystem_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.ecosystemsOneParams,
    response: { 200: 'GetEcosystemResponse' },
    detail: {
      tags: ['Ecosystem'],
      summary: 'Get ecosystem',
      description: 'Get ecosystem',
      operationId: 'ecosystemsOne',
    },
  })
  .get('/ecosystems/:ecosystem_id/categories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.categoriesAllParams,
    query: EcosystemsModel.categoriesAllQuery,
    response: { 200: 'GetCategoriesResponse' },
    detail: {
      tags: ['Category'],
      summary: 'List categories',
      description: 'List categories',
      operationId: 'categoriesAll',
    },
  })
  .get('/ecosystems/:ecosystem_id/categories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.categoriesOneParams,
    response: { 200: 'GetCategoryResponse' },
    detail: {
      tags: ['Category'],
      summary: 'Get category',
      description: 'Get category',
      operationId: 'categoriesOne',
    },
  })
  .get('/ecosystems/:ecosystem_id/categories/:id/listings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.categoryListingsAllParams,
    query: EcosystemsModel.categoryListingsAllQuery,
    response: { 200: 'GetListingsResponse' },
    detail: {
      tags: ['Category'],
      summary: 'List category listings',
      description: 'List category listings',
      operationId: 'categoryListingsAll',
    },
  })
  .get('/ecosystems/:ecosystem_id/collections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.collectionsAllParams,
    query: EcosystemsModel.collectionsAllQuery,
    response: { 200: 'GetCollectionsResponse' },
    detail: {
      tags: ['Collection'],
      summary: 'List collections',
      description: 'List collections',
      operationId: 'collectionsAll',
    },
  })
  .get('/ecosystems/:ecosystem_id/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.collectionsOneParams,
    response: { 200: 'GetCollectionResponse' },
    detail: {
      tags: ['Collection'],
      summary: 'Get collection',
      description: 'Get collection',
      operationId: 'collectionsOne',
    },
  })
  .get('/ecosystems/:ecosystem_id/collections/:id/listings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.collectionListingsAllParams,
    query: EcosystemsModel.collectionListingsAllQuery,
    response: { 200: 'GetListingsResponse' },
    detail: {
      tags: ['Collection'],
      summary: 'List collection listings',
      description: 'List collection listings',
      operationId: 'collectionListingsAll',
    },
  })
  .get('/ecosystems/:ecosystem_id/listings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.listingsAllParams,
    query: EcosystemsModel.listingsAllQuery,
    response: { 200: 'GetListingsResponse' },
    detail: {
      tags: ['Listing'],
      summary: 'List listings',
      description: 'List listings',
      operationId: 'listingsAll',
    },
  })
  .get('/ecosystems/:ecosystem_id/listings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.listingsOneParams,
    response: { 200: 'GetListingResponse' },
    detail: {
      tags: ['Listing'],
      summary: 'Get listing',
      description: 'Get listing',
      operationId: 'listingsOne',
    },
  })
  .get('/ecosystems/:ecosystem_id/products', ({ params }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.productsAllParams,
    response: { 200: 'GetProductsResponse' },
    detail: {
      tags: ['Product'],
      summary: 'List products',
      description: 'List products',
      operationId: 'productsAll',
    },
  })
  .get('/ecosystems/:ecosystem_id/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.productsOneParams,
    response: { 200: 'GetProductResponse' },
    detail: {
      tags: ['Product'],
      summary: 'Get product',
      description: 'Get product',
      operationId: 'productsOne',
    },
  })
  .get('/ecosystems/:ecosystem_id/products/:id/listings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EcosystemsModel.productListingsAllParams,
    query: EcosystemsModel.productListingsAllQuery,
    response: { 200: 'GetListingsResponse' },
    detail: {
      tags: ['Product'],
      summary: 'List product listings',
      description: 'List product listings',
      operationId: 'productListingsAll',
    },
  })
