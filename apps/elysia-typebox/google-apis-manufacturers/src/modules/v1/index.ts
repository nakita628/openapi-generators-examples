import { Elysia } from 'elysia'
import {
  AttributesSchema,
  CapacitySchema,
  CertificationSchema,
  CountSchema,
  DestinationStatusSchema,
  EmptySchema,
  FeatureDescriptionSchema,
  FloatUnitSchema,
  GrocerySchema,
  ImageSchema,
  IssueSchema,
  ListProductCertificationsResponseSchema,
  ListProductsResponseSchema,
  NutritionSchema,
  PriceSchema,
  ProductSchema,
  ProductCertificationSchema,
  ProductDetailSchema,
  VoluntaryNutritionFactSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Attributes: AttributesSchema,
    Capacity: CapacitySchema,
    Certification: CertificationSchema,
    Count: CountSchema,
    DestinationStatus: DestinationStatusSchema,
    Empty: EmptySchema,
    FeatureDescription: FeatureDescriptionSchema,
    FloatUnit: FloatUnitSchema,
    Grocery: GrocerySchema,
    Image: ImageSchema,
    Issue: IssueSchema,
    ListProductCertificationsResponse: ListProductCertificationsResponseSchema,
    ListProductsResponse: ListProductsResponseSchema,
    Nutrition: NutritionSchema,
    Price: PriceSchema,
    Product: ProductSchema,
    ProductCertification: ProductCertificationSchema,
    ProductDetail: ProductDetailSchema,
    VoluntaryNutritionFact: VoluntaryNutritionFactSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.manufacturersAccountsLanguagesProductCertificationsGetParams,
    query: V1Model.manufacturersAccountsLanguagesProductCertificationsGetQuery,
    response: { 200: 'ProductCertification' },
    detail: {
      tags: ['accounts'],
      description:
        'Gets a product certification by its name. This method can only be called by certification bodies.',
      operationId: 'manufacturers.accounts.languages.productCertifications.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/manufacturercenter'],
          Oauth2c: ['https://www.googleapis.com/auth/manufacturercenter'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.manufacturersAccountsLanguagesProductCertificationsDeleteParams,
    query: V1Model.manufacturersAccountsLanguagesProductCertificationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['accounts'],
      description:
        'Deletes a product certification by its name. This method can only be called by certification bodies.',
      operationId: 'manufacturers.accounts.languages.productCertifications.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/manufacturercenter'],
          Oauth2c: ['https://www.googleapis.com/auth/manufacturercenter'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.manufacturersAccountsLanguagesProductCertificationsPatchParams,
    query: V1Model.manufacturersAccountsLanguagesProductCertificationsPatchQuery,
    body: 'ProductCertification',
    response: { 200: 'ProductCertification' },
    detail: {
      tags: ['accounts'],
      description:
        'Updates (or creates if allow_missing = true) a product certification which links certifications with products. This method can only be called by certification bodies.',
      operationId: 'manufacturers.accounts.languages.productCertifications.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/manufacturercenter'],
          Oauth2c: ['https://www.googleapis.com/auth/manufacturercenter'],
        },
      ],
    },
  })
  .get('/v1/:parent/productCertifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.manufacturersAccountsLanguagesProductCertificationsListParams,
    query: V1Model.manufacturersAccountsLanguagesProductCertificationsListQuery,
    response: { 200: 'ListProductCertificationsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Lists product certifications from a specified certification body. This method can only be called by certification bodies.',
      operationId: 'manufacturers.accounts.languages.productCertifications.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/manufacturercenter'],
          Oauth2c: ['https://www.googleapis.com/auth/manufacturercenter'],
        },
      ],
    },
  })
  .get('/v1/:parent/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.manufacturersAccountsProductsListParams,
    query: V1Model.manufacturersAccountsProductsListQuery,
    response: { 200: 'ListProductsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all the products in a Manufacturer Center account.',
      operationId: 'manufacturers.accounts.products.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/manufacturercenter'],
          Oauth2c: ['https://www.googleapis.com/auth/manufacturercenter'],
        },
      ],
    },
  })
  .get('/v1/:parent/products/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.manufacturersAccountsProductsGetParams,
    query: V1Model.manufacturersAccountsProductsGetQuery,
    response: { 200: 'Product' },
    detail: {
      tags: ['accounts'],
      description:
        'Gets the product from a Manufacturer Center account, including product issues. A recently updated product takes around 15 minutes to process. Changes are only visible after it has been processed. While some issues may be available once the product has been processed, other issues may take days to appear.',
      operationId: 'manufacturers.accounts.products.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/manufacturercenter'],
          Oauth2c: ['https://www.googleapis.com/auth/manufacturercenter'],
        },
      ],
    },
  })
  .put('/v1/:parent/products/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.manufacturersAccountsProductsUpdateParams,
    query: V1Model.manufacturersAccountsProductsUpdateQuery,
    body: 'Attributes',
    response: { 200: 'Empty' },
    detail: {
      tags: ['accounts'],
      description:
        'Inserts or updates the attributes of the product in a Manufacturer Center account. Creates a product with the provided attributes. If the product already exists, then all attributes are replaced with the new ones. The checks at upload time are minimal. All required attributes need to be present for a product to be valid. Issues may show up later after the API has accepted a new upload for a product and it is possible to overwrite an existing valid product with an invalid product. To detect this, you should retrieve the product and check it for issues once the new version is available. Uploaded attributes first need to be processed before they can be retrieved. Until then, new products will be unavailable, and retrieval of previously uploaded products will return the original state of the product.',
      operationId: 'manufacturers.accounts.products.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/manufacturercenter'],
          Oauth2c: ['https://www.googleapis.com/auth/manufacturercenter'],
        },
      ],
    },
  })
  .delete('/v1/:parent/products/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.manufacturersAccountsProductsDeleteParams,
    query: V1Model.manufacturersAccountsProductsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['accounts'],
      description: 'Deletes the product from a Manufacturer Center account.',
      operationId: 'manufacturers.accounts.products.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/manufacturercenter'],
          Oauth2c: ['https://www.googleapis.com/auth/manufacturercenter'],
        },
      ],
    },
  })
