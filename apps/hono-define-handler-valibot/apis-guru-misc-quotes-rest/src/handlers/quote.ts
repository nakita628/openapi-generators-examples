import { Hono } from 'hono'
import {
  getQuoteHandler,
  putQuoteHandler,
  postQuoteHandler,
  deleteQuoteHandler,
  patchQuoteHandler,
  getQuoteAuthorsPopularHandler,
  getQuoteAuthorsSearchHandler,
  getQuoteCategoriesPopularHandler,
  getQuoteCategoriesSearchHandler,
  putQuoteDislikeHandler,
  postQuoteDislikeHandler,
  deleteQuoteDislikeHandler,
  getQuoteImageHandler,
  putQuoteImageHandler,
  deleteQuoteImageHandler,
  postQuoteImageBackgroundHandler,
  deleteQuoteImageBackgroundHandler,
  getQuoteImageBackgroundListHandler,
  getQuoteImageBackgroundSearchHandler,
  postQuoteImageBackgroundTagsAddHandler,
  postQuoteImageBackgroundTagsRemoveHandler,
  postQuoteImageFontHandler,
  deleteQuoteImageFontHandler,
  getQuoteImageFontListHandler,
  getQuoteImageFontSearchHandler,
  postQuoteImageFontTagsAddHandler,
  postQuoteImageFontTagsRemoveHandler,
  getQuoteImageSearchHandler,
  putQuoteLikeHandler,
  postQuoteLikeHandler,
  deleteQuoteLikeHandler,
  getQuoteListHandler,
  getQuoteRandomHandler,
  getQuoteSearchHandler,
  postQuoteTagsAddHandler,
  postQuoteTagsRemoveHandler,
} from '../routes'

export const quoteHandler = new Hono()
  .get(
    '/quote',
    getQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quote',
    putQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote',
    postQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quote',
    deleteQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/quote',
    patchQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/authors/popular',
    getQuoteAuthorsPopularHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/authors/search',
    getQuoteAuthorsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/categories/popular',
    getQuoteCategoriesPopularHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/categories/search',
    getQuoteCategoriesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quote/dislike',
    putQuoteDislikeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/dislike',
    postQuoteDislikeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quote/dislike',
    deleteQuoteDislikeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/image',
    getQuoteImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quote/image',
    putQuoteImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quote/image',
    deleteQuoteImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/image/background',
    postQuoteImageBackgroundHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quote/image/background',
    deleteQuoteImageBackgroundHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/image/background/list',
    getQuoteImageBackgroundListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/image/background/search',
    getQuoteImageBackgroundSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/image/background/tags/add',
    postQuoteImageBackgroundTagsAddHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/image/background/tags/remove',
    postQuoteImageBackgroundTagsRemoveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/image/font',
    postQuoteImageFontHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quote/image/font',
    deleteQuoteImageFontHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/image/font/list',
    getQuoteImageFontListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/image/font/search',
    getQuoteImageFontSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/image/font/tags/add',
    postQuoteImageFontTagsAddHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/image/font/tags/remove',
    postQuoteImageFontTagsRemoveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/image/search',
    getQuoteImageSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quote/like',
    putQuoteLikeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/like',
    postQuoteLikeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quote/like',
    deleteQuoteLikeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/list',
    getQuoteListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/random',
    getQuoteRandomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quote/search',
    getQuoteSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/tags/add',
    postQuoteTagsAddHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote/tags/remove',
    postQuoteTagsRemoveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
