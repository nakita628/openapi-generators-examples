import { Elysia, t } from 'elysia'
import {
  BulkImportRequestSchema,
  CategoryDTOSchema,
  CategoryResponseSchema,
  ConstraintViolationSchema,
  CreateCategoriesRequestSchema,
  CreateSlugRequestSchema,
  DiscountRequestSchema,
  DiscountResponseSchema,
  ErrorResponseSchema,
  FullProductUpdateRequestSchema,
  ImportResponseSchema,
  LibraryImagesResponseSchema,
  LibraryResponseSchema,
  MetadataDTOSchema,
  OnlinePropertiesSchema,
  OptionSchema,
  PresentationSchema,
  PresentationDTOSchema,
  PriceSchema,
  ProductCountResponseSchema,
  ProductCreateRequestSchema,
  ProductResponseSchema,
  RenameCategoryRequestSchema,
  SearchEngineOptimizationSchema,
  ShippingSchema,
  SlugResponseSchema,
  SourceDTOSchema,
  VariantDTOSchema,
  VariantOptionSchema,
  VariantOptionDefinitionSchema,
  VariantOptionDefinitionsSchema,
  VariantOptionPropertiesSchema,
  VariantOptionsResponseSchema,
  WeightSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    BulkImportRequest: BulkImportRequestSchema,
    CategoryDTO: CategoryDTOSchema,
    CategoryResponse: CategoryResponseSchema,
    ConstraintViolation: ConstraintViolationSchema,
    CreateCategoriesRequest: CreateCategoriesRequestSchema,
    CreateSlugRequest: CreateSlugRequestSchema,
    DiscountRequest: DiscountRequestSchema,
    DiscountResponse: DiscountResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    FullProductUpdateRequest: FullProductUpdateRequestSchema,
    ImportResponse: ImportResponseSchema,
    LibraryImagesResponse: LibraryImagesResponseSchema,
    LibraryResponse: LibraryResponseSchema,
    MetadataDTO: MetadataDTOSchema,
    OnlineProperties: OnlinePropertiesSchema,
    Option: OptionSchema,
    Presentation: PresentationSchema,
    PresentationDTO: PresentationDTOSchema,
    Price: PriceSchema,
    ProductCountResponse: ProductCountResponseSchema,
    ProductCreateRequest: ProductCreateRequestSchema,
    ProductResponse: ProductResponseSchema,
    RenameCategoryRequest: RenameCategoryRequestSchema,
    SearchEngineOptimization: SearchEngineOptimizationSchema,
    Shipping: ShippingSchema,
    SlugResponse: SlugResponseSchema,
    SourceDTO: SourceDTOSchema,
    VariantDTO: VariantDTOSchema,
    VariantOption: VariantOptionSchema,
    VariantOptionDefinition: VariantOptionDefinitionSchema,
    VariantOptionDefinitions: VariantOptionDefinitionsSchema,
    VariantOptionProperties: VariantOptionPropertiesSchema,
    VariantOptionsResponse: VariantOptionsResponseSchema,
    Weight: WeightSchema,
  })
  .get('/organizations/:organizationUuid/categories/v2', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getProductTypesParams,
    response: { 200: 'CategoryResponse' },
    detail: {
      tags: ['categories'],
      summary: 'Retrieve all categories',
      operationId: 'getProductTypes',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .post('/organizations/:organizationUuid/categories/v2', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createCategoriesParams,
    body: 'CreateCategoriesRequest',
    response: { 201: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['categories'],
      summary: 'Create a new category',
      operationId: 'createCategories',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .delete('/organizations/:organizationUuid/categories/v2/:categoryUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteCategoryParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['categories'],
      summary: 'Delete a category',
      operationId: 'deleteCategory',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .patch('/organizations/:organizationUuid/categories/v2/:categoryUuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.renameCategoryParams,
    body: 'RenameCategoryRequest',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['categories'],
      summary: 'Rename a category',
      operationId: 'renameCategory',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/discounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getAllDiscountsParams,
    response: { 200: OrganizationsModel.getAllDiscountsResponse200 },
    detail: {
      tags: ['discounts'],
      summary: 'Retrieve all discounts',
      operationId: 'getAllDiscounts',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .post('/organizations/:organizationUuid/discounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createDiscountParams,
    body: 'DiscountRequest',
    response: { 201: t.Void(), 400: 'ErrorResponse' },
    detail: {
      tags: ['discounts'],
      summary: 'Create a discount',
      description:
        'Creates a single discount entity. The location of the newly created discount will be available in the successful response as a HttpHeaders.LOCATION header',
      operationId: 'createDiscount',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/discounts/:discountUuid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getDiscountParams,
    headers: OrganizationsModel.getDiscountHeaders,
    response: { 200: 'DiscountResponse', 304: t.Void(), 404: t.Void() },
    detail: {
      tags: ['discounts'],
      summary: 'Retrieve a single discount',
      description:
        'Get the full discount with the provided UUID. The method supports conditional GET through providing a HttpHeaders.IF_NONE_MATCH header. If the conditional prerequisite is fullfilled, the full discount is returned: otherwise a 304 not modified will be returned with an empty body.',
      operationId: 'getDiscount',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .put(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateDiscountParams,
      headers: OrganizationsModel.updateDiscountHeaders,
      body: 'DiscountRequest',
      response: { 204: t.Void(), 400: 'ErrorResponse', 412: t.Void() },
      detail: {
        tags: ['discounts'],
        summary: 'Update a single discount',
        description:
          'Updates a discount entity using JSON merge patch (https://tools.ietf.org/html/rfc7386). This means that only included fields will be changed: null values removes the field on the target entity, and other values updates the field. Conditional updates are supported through the HttpHeaders.IF_MATCH header. If the conditional prerequisite is fullfilled, the discount is updated: otherwise a 412 precondition failed will be returned with an empty body.',
        operationId: 'updateDiscount',
        security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      },
    },
  )
  .delete('/organizations/:organizationUuid/discounts/:discountUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteDiscountParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['discounts'],
      summary: 'Delete a single discount ',
      operationId: 'deleteDiscount',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/images', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getAllImageUrlsParams,
    response: { 200: 'LibraryImagesResponse' },
    detail: {
      tags: ['images'],
      summary: 'Retrieve all library item images',
      description:
        'Retrieves all library items images used by the organization, sorted by updated date',
      operationId: 'getAllImageUrls',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/import/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getLatestImportStatusParams,
    response: { 200: 'ImportResponse', 404: t.Void() },
    detail: {
      tags: ['import'],
      summary: 'Get status for latest import',
      operationId: 'getLatestImportStatus',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/import/status/:importUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getStatusByUuidParams,
    response: { 200: 'ImportResponse', 404: t.Void() },
    detail: {
      tags: ['import'],
      summary: 'Get status for an import',
      operationId: 'getStatusByUuid',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .post('/organizations/:organizationUuid/import/v2', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.importLibraryV2Params,
    body: 'BulkImportRequest',
    response: { 200: 'ImportResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['import'],
      summary: 'Import library items',
      operationId: 'importLibraryV2',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/library', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getLibraryParams,
    query: OrganizationsModel.getLibraryQuery,
    response: { 200: 'LibraryResponse', 412: t.Void() },
    detail: {
      tags: ['library'],
      summary: 'Retrieve the entire library',
      description:
        'Will return the entire library for the authenticated user. If size of the library exceeds server preferences (normally 500) or the value of the optional limit parameter, the result will be paginated. Paginated responses return a Link header, indicating the next URI to fetch. The resulting header value will look something like:\n\n<https://products.izettle.com/organizations/self/library?limit=X&offset=Y>; rel="next"\n\nwhere limit is number of items in response, and offset is the current position in pagination. The rel-part in the header is the links relation to the data previously recieved. The idea is that as long as this header is present there are still items remaining to be fetched. When either the header is not present or it\'s value doesn\'t contain any "next" value, all items have been sent to the client.\n\nNote: The client should NOT try to extract query parameters from the URI, but rather use it as-is for the next request. Also, clients should be perpared that one Link header might contain multiple other IRIs that are not "next" (there will never be more than one "next" though). See more at:\n\n    IETF: https://tools.ietf.org/html/rfc5988\n    GitHub: https://developer.github.com/guides/traversing-with-pagination/\n\nIf eventLogUuid is provided, the response will only include events affecting the library since that event. Such responses are normally quite small and would be a preferred method for most fat clients after retrieving the initial full library.\n',
      operationId: 'getLibrary',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/products', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getAllProductsInPosParams,
    response: { 200: OrganizationsModel.getAllProductsInPosResponse200 },
    detail: {
      tags: ['products'],
      summary: 'Retrieve all products visible in POS',
      operationId: 'getAllProductsInPos',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .post('/organizations/:organizationUuid/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createProductParams,
    query: OrganizationsModel.createProductQuery,
    body: 'ProductCreateRequest',
    response: { 201: 'ProductResponse' },
    detail: {
      tags: ['products'],
      summary: 'Create a new product',
      operationId: 'createProduct',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .delete('/organizations/:organizationUuid/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteProductsParams,
    query: OrganizationsModel.deleteProductsQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Delete a list of products',
      operationId: 'deleteProducts',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .post('/organizations/:organizationUuid/products/online/slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createProductSlugParams,
    body: 'CreateSlugRequest',
    response: { 200: 'SlugResponse' },
    detail: {
      tags: ['products/online'],
      summary: 'Create a product identifier',
      description:
        'Creates a unique slug (identifier) for a product. The slug is used to create a product URL',
      operationId: 'createProductSlug',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/products/options', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getAllOptionsParams,
    response: { 200: OrganizationsModel.getAllOptionsResponse200 },
    detail: {
      tags: ['products'],
      summary: 'Retrieve an aggregate of active Options in the library',
      operationId: 'getAllOptions',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/products/v2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getAllProductsV2Params,
    query: OrganizationsModel.getAllProductsV2Query,
    response: { 200: OrganizationsModel.getAllProductsV2Response200 },
    detail: {
      tags: ['products'],
      summary: 'Retrieve all products visible in POS – v2',
      operationId: 'getAllProductsV2',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .get('/organizations/:organizationUuid/products/v2/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.countAllProductsParams,
    response: { 200: OrganizationsModel.countAllProductsResponse200 },
    detail: {
      tags: ['products'],
      summary: 'Retrieve the count of existing products',
      operationId: 'countAllProducts',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .put(
    '/organizations/:organizationUuid/products/v2/:productUuid',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateProductParams,
      headers: OrganizationsModel.updateProductHeaders,
      body: 'FullProductUpdateRequest',
      response: { 204: t.Void(), 400: 'ErrorResponse', 412: t.Void() },
      detail: {
        tags: ['products'],
        summary: 'Update a single product',
        description:
          'Updates a product entity using JSON merge patch (https://tools.ietf.org/html/rfc7386). This means that only included fields will be changed: null values removes the field on the target entity, and other values updates the field. Conditional updates are supported through the HttpHeaders.IF_MATCH header. If the conditional prerequisite is fullfilled, the product is updated: otherwise a 412 (precondition failed) will be returned with an empty body.',
        operationId: 'updateProduct',
        security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      },
    },
  )
  .get('/organizations/:organizationUuid/products/:productUuid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getProductParams,
    headers: OrganizationsModel.getProductHeaders,
    response: { 200: 'ProductResponse', 304: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Retrieve a single product',
      description:
        'Get the full product with the provided UUID. The method supports conditional GET through providing a HttpHeaders.IF_NONE_MATCH header. If the conditional prerequisite is fullfilled, the full product is returned, otherwise a 304 not modified will be returned with an empty body.',
      operationId: 'getProduct',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .delete('/organizations/:organizationUuid/products/:productUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteProductParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Delete a single product',
      operationId: 'deleteProduct',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
