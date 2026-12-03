import { Elysia, t } from 'elysia'
import {
  BatchInputPriceBookAddProductRequestSchema,
  BatchInputPriceBookItemBatchUpdateInputSchema,
  BatchInputSimplePublicObjectIdSchema,
  BatchResponsePriceBookItemResponseSchema,
  BatchResponsePriceBookItemResponseWithErrorsSchema,
  BatchResponseSimplePublicObjectIdWithErrorsSchema,
  CollectionResponsePriceBookItemResponseForwardPagingSchema,
  CollectionResponsePriceBookResponseForwardPagingSchema,
  ErrorDetailSchema,
  ForwardPagingSchema,
  NextPageSchema,
  PriceBookAddProductRequestSchema,
  PriceBookCreateRequestSchema,
  PriceBookItemBatchUpdateInputSchema,
  PriceBookItemResponseSchema,
  PriceBookItemUpdateRequestSchema,
  PriceBookResponseSchema,
  PriceBookUpdateRequestSchema,
  PriceBookValidateResponseSchema,
  PriceEntrySchema,
  PriceUpdateEntrySchema,
  PricingSchema,
  PricingUpdateRequestSchema,
  SimplePublicObjectIdSchema,
  StandardErrorSchema,
} from '../../components/schemas'
import { CommerceModel } from './model'

export const commerce = new Elysia()
  .model({
    BatchInputPriceBookAddProductRequest: BatchInputPriceBookAddProductRequestSchema,
    BatchInputPriceBookItemBatchUpdateInput: BatchInputPriceBookItemBatchUpdateInputSchema,
    BatchInputSimplePublicObjectId: BatchInputSimplePublicObjectIdSchema,
    BatchResponsePriceBookItemResponse: BatchResponsePriceBookItemResponseSchema,
    BatchResponsePriceBookItemResponseWithErrors:
      BatchResponsePriceBookItemResponseWithErrorsSchema,
    BatchResponseSimplePublicObjectIdWithErrors: BatchResponseSimplePublicObjectIdWithErrorsSchema,
    CollectionResponsePriceBookItemResponseForwardPaging:
      CollectionResponsePriceBookItemResponseForwardPagingSchema,
    CollectionResponsePriceBookResponseForwardPaging:
      CollectionResponsePriceBookResponseForwardPagingSchema,
    ErrorDetail: ErrorDetailSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    PriceBookAddProductRequest: PriceBookAddProductRequestSchema,
    PriceBookCreateRequest: PriceBookCreateRequestSchema,
    PriceBookItemBatchUpdateInput: PriceBookItemBatchUpdateInputSchema,
    PriceBookItemResponse: PriceBookItemResponseSchema,
    PriceBookItemUpdateRequest: PriceBookItemUpdateRequestSchema,
    PriceBookResponse: PriceBookResponseSchema,
    PriceBookUpdateRequest: PriceBookUpdateRequestSchema,
    PriceBookValidateResponse: PriceBookValidateResponseSchema,
    PriceEntry: PriceEntrySchema,
    PriceUpdateEntry: PriceUpdateEntrySchema,
    Pricing: PricingSchema,
    PricingUpdateRequest: PricingUpdateRequestSchema,
    SimplePublicObjectId: SimplePublicObjectIdSchema,
    StandardError: StandardErrorSchema,
  })
  .get('/commerce/price-books/2026-09/price-books', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      CommerceModel.getCommercePriceBooks202609PriceBooksCommercePriceBooks202609BetaPriceBooksQuery,
    response: { 200: 'CollectionResponsePriceBookResponseForwardPaging', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Retrieve price books',
      description:
        'Retrieve a list of price books available in your HubSpot account. This endpoint supports pagination and can return archived price books if specified. It is useful for accessing and managing pricing information across different products and services.',
      operationId:
        'get-/commerce/price-books/2026-09/price-books_/commerce/price-books/2026-09-beta/price-books',
      security: [{ oauth2: ['cpq.price_books.read'] }],
    },
  })
  .post('/commerce/price-books/2026-09/price-books', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PriceBookCreateRequest',
    response: { 201: 'PriceBookResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create price book',
      description:
        'Create a new price book in your HubSpot account. This endpoint allows you to define custom properties, a name, and supported currencies for the price book. A successful request will return the URL of the newly created resource.',
      operationId: 'post-/commerce/price-books/2026-09/price-books',
      security: [{ oauth2: ['cpq.price_books.write'] }],
    },
  })
  .get('/commerce/price-books/2026-09/price-books/:priceBookId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.getCommercePriceBooks202609PriceBooksPriceBookIdParams,
    query: CommerceModel.getCommercePriceBooks202609PriceBooksPriceBookIdQuery,
    response: { 200: 'PriceBookResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve price book',
      description:
        'Retrieve a specific price book by its unique identifier in your HubSpot account. This endpoint allows you to access detailed information about a price book, including its status and supported currencies. It can be useful for managing and reviewing pricing strategies within your commerce system.',
      operationId: 'get-/commerce/price-books/2026-09/price-books/{priceBookId}',
      security: [{ oauth2: ['cpq.price_books.read'] }],
    },
  })
  .delete('/commerce/price-books/2026-09/price-books/:priceBookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.deleteCommercePriceBooks202609PriceBooksPriceBookIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete price book',
      description:
        'Delete a specific price book from your HubSpot account using its unique identifier. This operation will permanently remove the price book and its associated data, making it unavailable for future use.',
      operationId: 'delete-/commerce/price-books/2026-09/price-books/{priceBookId}',
      security: [{ oauth2: ['cpq.price_books.write'] }],
    },
  })
  .patch('/commerce/price-books/2026-09/price-books/:priceBookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.patchCommercePriceBooks202609PriceBooksPriceBookIdParams,
    body: 'PriceBookUpdateRequest',
    response: { 200: 'PriceBookResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update price book',
      description:
        'Update an existing price book in your HubSpot account. This operation allows you to modify details such as the name, description, supported currencies, and custom properties of a price book. It is useful for keeping your price book information up to date with the latest changes.',
      operationId: 'patch-/commerce/price-books/2026-09/price-books/{priceBookId}',
      security: [{ oauth2: ['cpq.price_books.write'] }],
    },
  })
  .post('/commerce/price-books/2026-09/price-books/:priceBookId/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.postCommercePriceBooks202609PriceBooksPriceBookIdActivateParams,
    response: { 200: 'PriceBookResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Activate price book',
      description:
        'Activate a specific price book in your HubSpot account. This operation changes the status of the price book to active, allowing it to be used in transactions and other operations. Ensure that the price book ID is correct before activation.',
      operationId: 'post-/commerce/price-books/2026-09/price-books/{priceBookId}/activate',
      security: [{ oauth2: ['cpq.price_books.write'] }],
    },
  })
  .post('/commerce/price-books/2026-09/price-books/:priceBookId/deactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.postCommercePriceBooks202609PriceBooksPriceBookIdDeactivateParams,
    response: { 200: 'PriceBookResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Deactivate price book',
      description:
        'Deactivate a specific price book in your HubSpot account. This action changes the status of the price book to inactive, making it unavailable for use in transactions. Use this endpoint when you need to temporarily or permanently disable a price book without deleting it.',
      operationId: 'post-/commerce/price-books/2026-09/price-books/{priceBookId}/deactivate',
      security: [{ oauth2: ['cpq.price_books.write'] }],
    },
  })
  .get('/commerce/price-books/2026-09/price-books/:priceBookId/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      CommerceModel.getCommercePriceBooks202609PriceBooksPriceBookIdItemsCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsParams,
    query:
      CommerceModel.getCommercePriceBooks202609PriceBooksPriceBookIdItemsCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsQuery,
    response: { 200: 'CollectionResponsePriceBookItemResponseForwardPaging', default: t.Void() },
    detail: {
      tags: ['Items'],
      summary: 'List price book items',
      description:
        'Retrieve a list of items associated with a specific price book in your HubSpot account. This endpoint allows you to paginate through the items and specify which properties to include in the response. It is useful for managing and viewing the details of products linked to a particular price book.',
      operationId:
        'get-/commerce/price-books/2026-09/price-books/{priceBookId}/items_/commerce/price-books/2026-09-beta/price-books/{priceBookId}/items',
      security: [{ oauth2: ['cpq.price_books.read'] }],
    },
  })
  .post('/commerce/price-books/2026-09/price-books/:priceBookId/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      CommerceModel.postCommercePriceBooks202609PriceBooksPriceBookIdItemsCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsParams,
    body: 'PriceBookAddProductRequest',
    response: { 201: 'PriceBookItemResponse', default: t.Void() },
    detail: {
      tags: ['Items'],
      summary: 'Add price book items',
      description:
        'Add new items to a specified price book in your HubSpot account. This endpoint allows you to associate products with a price book by providing the necessary product details. It is useful for managing and updating the contents of your price books efficiently.',
      operationId:
        'post-/commerce/price-books/2026-09/price-books/{priceBookId}/items_/commerce/price-books/2026-09-beta/price-books/{priceBookId}/items',
      security: [{ oauth2: ['cpq.price_books.write'] }],
    },
  })
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/archive',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CommerceModel.postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsBatchArchiveParams,
      body: 'BatchInputSimplePublicObjectId',
      response: {
        204: t.Void(),
        207: 'BatchResponseSimplePublicObjectIdWithErrors',
        default: t.Void(),
      },
      detail: {
        tags: ['Batch'],
        summary: 'Batch archive price book items',
        description:
          'Archive multiple items within a specified price book in a single batch operation. This endpoint is useful for managing large sets of price book items that need to be archived simultaneously, streamlining the process and reducing the number of individual requests.',
        operationId:
          'post-/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/archive_/commerce/price-books/2026-09-beta/price-books/{priceBookId}/items/batch/archive',
        security: [{ oauth2: ['cpq.price_books.write'] }],
      },
    },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/create',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CommerceModel.postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsBatchCreateParams,
      body: 'BatchInputPriceBookAddProductRequest',
      response: {
        201: 'BatchResponsePriceBookItemResponse',
        207: 'BatchResponsePriceBookItemResponseWithErrors',
        default: t.Void(),
      },
      detail: {
        tags: ['Batch'],
        summary: 'Batch create price book items',
        description:
          'Create multiple items in a specified price book in a single batch operation. This endpoint is useful for efficiently adding a large number of items to a price book, reducing the need for multiple individual requests. The operation returns a batch response indicating the success or failure of each item creation.',
        operationId:
          'post-/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/create_/commerce/price-books/2026-09-beta/price-books/{priceBookId}/items/batch/create',
        security: [{ oauth2: ['cpq.price_books.write'] }],
      },
    },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/update',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CommerceModel.postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsBatchUpdateParams,
      body: 'BatchInputPriceBookItemBatchUpdateInput',
      response: {
        200: 'BatchResponsePriceBookItemResponse',
        207: 'BatchResponsePriceBookItemResponseWithErrors',
        default: t.Void(),
      },
      detail: {
        tags: ['Batch'],
        summary: 'Batch update price book items',
        description:
          'Update multiple items in a specified price book in a single batch operation. This endpoint allows for efficient updates of price book items, making it useful for managing large sets of data within a price book. The operation returns a batch response indicating the success or failure of each item update.',
        operationId:
          'post-/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/update_/commerce/price-books/2026-09-beta/price-books/{priceBookId}/items/batch/update',
        security: [{ oauth2: ['cpq.price_books.write'] }],
      },
    },
  )
  .get(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        CommerceModel.getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsPriceBookItemIdParams,
      query:
        CommerceModel.getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsPriceBookItemIdQuery,
      response: { 200: 'PriceBookItemResponse', default: t.Void() },
      detail: {
        tags: ['Items'],
        summary: 'Retrieve price book item',
        description:
          'Retrieve a specific item from a price book using its unique identifiers. This endpoint allows you to access detailed information about a particular item within a specified price book, including its properties and archived status if applicable.',
        operationId:
          'get-/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}_/commerce/price-books/2026-09-beta/price-books/{priceBookId}/items/{priceBookItemId}',
        security: [{ oauth2: ['cpq.price_books.read'] }],
      },
    },
  )
  .delete(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CommerceModel.deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Items'],
        summary: 'Delete price book item',
        description:
          'Remove a specific item from a price book in your HubSpot account. This operation is irreversible and will permanently delete the item identified by the given priceBookItemId from the price book specified by priceBookId.',
        operationId:
          'delete-/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
        security: [{ oauth2: ['cpq.price_books.write'] }],
      },
    },
  )
  .patch(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        CommerceModel.patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdParams,
      query:
        CommerceModel.patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQuery,
      body: 'PriceBookItemUpdateRequest',
      response: { 200: 'PriceBookItemResponse', default: t.Void() },
      detail: {
        tags: ['Items'],
        summary: 'Update price book item',
        description:
          'Update a specific item within a price book in your HubSpot account. This operation allows you to modify details such as pricing, billing frequency, and custom properties for the specified item. Ensure that the item is identified correctly by its unique priceBookId and priceBookItemId.',
        operationId:
          'patch-/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
        security: [{ oauth2: ['cpq.price_books.write'] }],
      },
    },
  )
  .post('/commerce/price-books/2026-09/price-books/:priceBookId/validate', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.postCommercePriceBooks202609PriceBooksPriceBookIdValidateParams,
    response: { 200: 'PriceBookValidateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Validate price book',
      description:
        'Validate a specific price book in your HubSpot account. This endpoint checks the integrity and correctness of the price book identified by the given priceBookId. Use this to ensure that the price book meets all necessary criteria before proceeding with further operations.',
      operationId: 'post-/commerce/price-books/2026-09/price-books/{priceBookId}/validate',
      security: [{ oauth2: ['cpq.price_books.read'] }],
    },
  })
