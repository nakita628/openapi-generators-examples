import { Elysia, t } from 'elysia'
import {
  GifSchema,
  ImageSchema,
  MetaSchema,
  PaginationSchema,
  UserSchema,
} from '../../components/schemas'
import { StickersModel } from './model'

export const stickers = new Elysia()
  .model({
    Gif: GifSchema,
    Image: ImageSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    User: UserSchema,
  })
  .get('/stickers/random', ({ query }) => { throw new Error('Not implemented') }, {
    query: StickersModel.randomStickerQuery,
    response: {
      200: StickersModel.randomStickerResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['stickers'],
      summary: 'Random Sticker',
      description:
        'Returns a random GIF, limited by tag. Excluding the tag parameter will return a random GIF from the GIPHY catalog.\n',
      operationId: 'randomSticker',
    },
  })
  .get('/stickers/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: StickersModel.searchStickersQuery,
    response: {
      200: StickersModel.searchStickersResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['stickers'],
      summary: 'Search Stickers',
      description:
        'Replicates the functionality and requirements of the classic GIPHY search, but returns animated stickers rather than GIFs.\n',
      operationId: 'searchStickers',
    },
  })
  .get('/stickers/translate', ({ query }) => { throw new Error('Not implemented') }, {
    query: StickersModel.translateStickerQuery,
    response: {
      200: StickersModel.translateStickerResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['stickers'],
      summary: 'Translate phrase to Sticker',
      description:
        'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIFs.\n',
      operationId: 'translateSticker',
    },
  })
  .get('/stickers/trending', ({ query }) => { throw new Error('Not implemented') }, {
    query: StickersModel.trendingStickersQuery,
    response: {
      200: StickersModel.trendingStickersResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['stickers'],
      summary: 'Trending Stickers',
      description:
        'Fetch Stickers currently trending online. Hand curated by the GIPHY editorial team. Returns 25 results by default.\n',
      operationId: 'trendingStickers',
    },
  })
