import { Elysia, t } from 'elysia'
import { ErrorModelSchema, GetProductDetailsSchema } from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, GetProductDetails: GetProductDetailsSchema })
  .get('/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.getProductsQuery,
    response: {
      200: ProductsModel.getProductsResponse200,
      400: ProductsModel.getProductsResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Return all your products',
      description:
        'Retrieve a paginated list of all ecommerce products stored in your Brevo account. Results are sorted by creation date in descending order by default, and can be filtered by product IDs, name (minimum 3 characters), price range, category IDs, modification date, creation date, or deletion status. Use the `search` parameter to query across SKU, name, and ID simultaneously — results are prioritized as exact SKU match > SKU prefix match > name match > ID match. Pagination defaults to 50 products per page (maximum 1000), and the response includes a `count` field with the total number of matching products.',
      operationId: 'getProducts',
    },
  })
  .post('/products', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProductsModel.createUpdateProductBody,
    response: {
      201: ProductsModel.createUpdateProductResponse201,
      204: t.Void(),
      400: ProductsModel.createUpdateProductResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Create/Update a product',
      description:
        'Create a new ecommerce product or update an existing one, identified by the mandatory `id` field. When `updateEnabled` is `false` (the default), the endpoint inserts a new product and returns `201`; if the product ID already exists, a `400` error is returned. When `updateEnabled` is `true`, the endpoint performs an upsert, returning `201` for a new product or `204` for an update. The `name` field is mandatory for creation but optional for updates. Product images are downloaded, validated (max 5 MB, formats: jpeg, jpg, png, bmp, gif, webp), and re-hosted on S3. The `metaInfo` object supports up to 20 keys with a cumulative size limit of approximately 1000 KB.',
      operationId: 'createUpdateProduct',
    },
  })
  .post('/products/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProductsModel.createUpdateBatchProductsBody,
    response: {
      201: ProductsModel.createUpdateBatchProductsResponse201,
      400: ProductsModel.createUpdateBatchProductsResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Create products in batch',
      description:
        'Create or update multiple ecommerce products in a single request. The `products` array accepts up to 100 product objects for creation (or up to 1000 when `updateEnabled` is `true` and the account has an increased limit). Each product requires a unique `id` and `name` (name is mandatory for creation only). When `updateEnabled` is `false`, all products are inserted as new; if any ID already exists, a `400` error is returned. When `updateEnabled` is `true`, existing products are updated and new ones are created via upsert. Duplicate IDs within the same request payload are rejected. The response returns the count of created and updated products.',
      operationId: 'createUpdateBatchProducts',
    },
  })
  .get('/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.getProductInfoParams,
    response: {
      200: 'GetProductDetails',
      400: ProductsModel.getProductInfoResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Ecommerce'],
      summary: "Get a product's details",
      description:
        'Retrieve the full details of a single ecommerce product by its unique ID. The response includes the product name, price, SKU, URL, image URLs (original and thumbnails), categories, stock level, meta information, creation and modification timestamps, and deletion status. Returns a `404` error if no product matches the provided ID.',
      operationId: 'getProductInfo',
    },
  })
  .post('/products/:id/alerts/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.createProductAlertParams,
    body: ProductsModel.createProductAlertBody,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Create a product alert for a contact',
      description:
        'Register a contact to receive an alert for a specific product event, such as `back_in_stock`. At least one contact identifier (`ext_id`, `email`, or `sms`) must be provided; when multiple are given, priority is `ext_id` > `email` > `sms`. Returns a `404` error if the product ID does not exist, and a `403` error if product alerts are not enabled for the account.',
      operationId: 'createProductAlert',
    },
  })
