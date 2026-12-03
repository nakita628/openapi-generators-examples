import { Hono } from 'hono'
import {
  getCommercePriceBooks202609PriceBooksHandler,
  postCommercePriceBooks202609PriceBooksHandler,
  getCommercePriceBooks202609PriceBooksPriceBookIdHandler,
  deleteCommercePriceBooks202609PriceBooksPriceBookIdHandler,
  patchCommercePriceBooks202609PriceBooksPriceBookIdHandler,
  postCommercePriceBooks202609PriceBooksPriceBookIdActivateHandler,
  postCommercePriceBooks202609PriceBooksPriceBookIdDeactivateHandler,
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler,
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler,
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveHandler,
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateHandler,
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateHandler,
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler,
  deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler,
  patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler,
  postCommercePriceBooks202609PriceBooksPriceBookIdValidateHandler,
} from '../routes'

export const commerceHandler = new Hono()
  .get(
    '/commerce/price-books/2026-09/price-books',
    getCommercePriceBooks202609PriceBooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commerce/price-books/2026-09/price-books',
    postCommercePriceBooks202609PriceBooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/commerce/price-books/2026-09/price-books/:priceBookId',
    getCommercePriceBooks202609PriceBooksPriceBookIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/commerce/price-books/2026-09/price-books/:priceBookId',
    deleteCommercePriceBooks202609PriceBooksPriceBookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/commerce/price-books/2026-09/price-books/:priceBookId',
    patchCommercePriceBooks202609PriceBooksPriceBookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/activate',
    postCommercePriceBooks202609PriceBooksPriceBookIdActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/deactivate',
    postCommercePriceBooks202609PriceBooksPriceBookIdDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items',
    getCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items',
    postCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/archive',
    postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/create',
    postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/update',
    postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/validate',
    postCommercePriceBooks202609PriceBooksPriceBookIdValidateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
