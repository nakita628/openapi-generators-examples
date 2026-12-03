import { Hono } from 'hono'
import {
  getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguageHandler,
  getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler,
  getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler,
  getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler,
  getApiIconsetsV3TotalSinceSinceHandler,
  getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler,
  postApiTaskWebFontCollectionHandler,
  postApiTaskWebFontIconsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/iconsets/v3/categories?platform=:platform&language=:language',
    getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/iconsets/v3/category?category=:category&subcategory=:subcategory&amount=:amount&offset=:offset&platform=:platform&language=:language',
    getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/iconsets/v3/latest?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language',
    getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/iconsets/v3/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/iconsets/v3/total?since=:since',
    getApiIconsetsV3TotalSinceSinceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/iconsets/v4/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/task/web-font/collection',
    postApiTaskWebFontCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/task/web-font/icons',
    postApiTaskWebFontIconsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
